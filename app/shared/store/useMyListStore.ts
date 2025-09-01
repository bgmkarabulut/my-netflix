// store/useMyListStore.ts
import { create } from "zustand";
import { persist } from "zustand/middleware";
import { useProfileStore } from "./useProfileStore";

interface MediaItem {
  id: number;
  title?: string;
  name?: string;
  poster_path: string;
  media_type: "movie" | "series";
}

interface MyListState {
  items: MediaItem[];
  addItem: (item: MediaItem) => void;
  removeItem: (id: number) => void;
  isInList: (id: number) => boolean;
}

// Dinamik key üretici (profil bazlı)
const getStorageKey = () => {
  const profile = useProfileStore.getState().selectedProfile;
  return `my-list-${profile?.id ?? "default"}`;
};

export const useMyListStore = create<MyListState>()(
  persist(
    (set, get) => ({
      items: [],
      addItem: (item) => {
        const exists = get().items.find(
          (i) => i.id === item.id && i.media_type === item.media_type
        );
        if (!exists) set({ items: [...get().items, item] });
      },
      removeItem: (id) =>
        set({ items: get().items.filter((i) => i.id !== id) }),
      isInList: (id) => get().items.some((i) => i.id === id),
    }),
    {
      name: getStorageKey(), // 👈 profil bazlı storage key
    }
  )
);
