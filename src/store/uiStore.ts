import { create } from "zustand";

type UIState = {
  darkMode: boolean;
  toggleDarkMode: () => void;
};

export const useUIStore = create<UIState>((set) => ({
  darkMode: false,
  toggleDarkMode: () => set((state) => ({ darkMode: !state.darkMode })),
}));
