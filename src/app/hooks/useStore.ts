import { create } from "zustand";

type State = {
  selectedCategory: string | null;
  setCategory: (slug: string | null) => void;
};

export const useStore = create<State>((set) => ({
  selectedCategory: null,
  setCategory: (slug) => set({ selectedCategory: slug }),
}));
