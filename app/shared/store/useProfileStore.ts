// store/useProfileStore.ts
import { create } from "zustand";
import { persist } from "zustand/middleware";
import { Profile } from "@/data/Profile";
interface ProfileState {
  selectedProfile: Profile | null;
  setSelectedProfile: (profile: Profile) => void;
  clearProfile: () => void;
}

export const useProfileStore = create<ProfileState>()(
  persist(
    (set) => ({
      selectedProfile: null,
      setSelectedProfile: (profile) => set({ selectedProfile: profile }),
      clearProfile: () => set({ selectedProfile: null }),
    }),
    { name: "active-profile" }
  )
);
