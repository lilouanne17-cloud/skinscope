"use client";

import { createContext, useCallback, useContext, useEffect, useState } from "react";
import type { AuthChangeEvent } from "@supabase/supabase-js";
import type { PlanId } from "@/lib/plans";
import { supabaseBrowser } from "@/lib/supabase/client";
import type { Profile } from "@/lib/types";

interface Account {
  /** Comptes configurés (Supabase) */
  enabled: boolean;
  /** Paiement configuré (Stripe) */
  payments: boolean;
  user: { email: string } | null;
  plan: PlanId;
  /** Profil de peau enregistré dans le compte */
  profile: Profile | null;
  loading: boolean;
  refresh: () => Promise<void>;
  signOut: () => Promise<void>;
}

const EMPTY: Account = {
  enabled: false,
  payments: false,
  user: null,
  plan: "gratuit",
  profile: null,
  loading: true,
  refresh: async () => {},
  signOut: async () => {},
};
const Ctx = createContext<Account>(EMPTY);
const PLAN_CACHE = "skinscope-plan";

export function AccountProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<Omit<Account, "refresh" | "signOut">>(EMPTY);

  const refresh = useCallback(async () => {
    try {
      const r = await fetch("/api/compte", { cache: "no-store" });
      const d = await r.json();
      setState({ enabled: d.enabled, payments: d.payments, user: d.user, plan: d.plan, profile: d.profile, loading: false });
      // Copie locale de la formule, utilisée par le compteur de scans
      if (d.plan && d.plan !== "gratuit") localStorage.setItem(PLAN_CACHE, d.plan);
      else localStorage.removeItem(PLAN_CACHE);
    } catch {
      setState((s) => ({ ...s, loading: false }));
    }
  }, []);

  useEffect(() => {
    refresh();
    const sb = supabaseBrowser();
    if (!sb) return;
    const { data } = sb.auth.onAuthStateChange((event: AuthChangeEvent) => {
      if (event === "SIGNED_IN" || event === "SIGNED_OUT" || event === "USER_UPDATED") refresh();
    });
    return () => data.subscription.unsubscribe();
  }, [refresh]);

  const signOut = useCallback(async () => {
    await supabaseBrowser()?.auth.signOut();
    await refresh();
  }, [refresh]);

  return <Ctx.Provider value={{ ...state, refresh, signOut }}>{children}</Ctx.Provider>;
}

export const useAccount = () => useContext(Ctx);
