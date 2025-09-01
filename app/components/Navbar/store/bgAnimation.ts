import { create } from "zustand";
interface bgAnimationState {
  showBackground: boolean;
  setShowBackground: (value: boolean) => void;
}
export const useBgAnimation = create<bgAnimationState>((set) => ({
  showBackground: false,
  setShowBackground: (value) => set({ showBackground: value }),
}));
//Navbar aşağı kayarken siyah olsun diye kullandım
