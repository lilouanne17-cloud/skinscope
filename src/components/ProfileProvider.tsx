"use client";

import { createContext, useContext, useEffect, useRef, useState } from "react";
import { useAccount } from "./AccountProvider";
import { EMPTY_PROFILE } from "@/lib/match";
import type { Profile } from "@/lib/types";

const KEY = "skinscope-profile";

interface Ctx {
  profile: Profile;
  setProfile: (p: Profile) => void;
  isSet: boolean;
  /** Profil lu depuis le navigateur (faux pendant le tout premier affichage). */
  ready: boolean;
}

const ProfileContext = createContext<Ctx>({ profile: EMPTY_PROFILE, setProfile: () => {}, isSet: false, ready: false });

export function ProfileProvider({ children }: { children: React.ReactNode }) {
  const [profile, setState] = useState<Profile>(EMPTY_PROFILE);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(KEY);
      if (raw) setState({ ...EMPTY_PROFILE, ...JSON.parse(raw) });
    } catch {}
    setReady(true);
  }, []);

  // Avec un compte : le profil du compte l'emporte ; sinon on envoie au compte celui du navigateur.
  const account = useAccount();
  const synced = useRef<string | null>(null);
  useEffect(() => {
    if (!ready || !account.user || synced.current === account.user.email) return;
    synced.current = account.user.email;
    if (account.profile?.skinType) {
      const p = { ...EMPTY_PROFILE, ...account.profile };
      setState(p);
      localStorage.setItem(KEY, JSON.stringify(p));
    } else if (profile.skinType) {
      saveRemote(profile);
    }
  }, [ready, account.user, account.profile]); // eslint-disable-line react-hooks/exhaustive-deps

  const setProfile = (p: Profile) => {
    setState(p);
    localStorage.setItem(KEY, JSON.stringify(p));
    if (account.user) saveRemote(p);
  };

  return (
    <ProfileContext.Provider value={{ profile, setProfile, isSet: profile.skinType !== null, ready }}>
      {children}
    </ProfileContext.Provider>
  );
}

function saveRemote(p: Profile) {
  fetch("/api/profil", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(p) }).catch(() => {});
}

export const useProfile = () => useContext(ProfileContext);
