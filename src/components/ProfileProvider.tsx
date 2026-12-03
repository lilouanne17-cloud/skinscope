"use client";

import { createContext, useContext, useEffect, useState } from "react";
import { EMPTY_PROFILE } from "@/lib/match";
import type { Profile } from "@/lib/types";

const KEY = "skinscope-profile";

interface Ctx {
  profile: Profile;
  setProfile: (p: Profile) => void;
  isSet: boolean;
}

const ProfileContext = createContext<Ctx>({ profile: EMPTY_PROFILE, setProfile: () => {}, isSet: false });

export function ProfileProvider({ children }: { children: React.ReactNode }) {
  const [profile, setState] = useState<Profile>(EMPTY_PROFILE);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(KEY);
      if (raw) setState({ ...EMPTY_PROFILE, ...JSON.parse(raw) });
    } catch {}
  }, []);

  const setProfile = (p: Profile) => {
    setState(p);
    localStorage.setItem(KEY, JSON.stringify(p));
  };

  return (
    <ProfileContext.Provider value={{ profile, setProfile, isSet: profile.skinType !== null }}>
      {children}
    </ProfileContext.Provider>
  );
}

export const useProfile = () => useContext(ProfileContext);
