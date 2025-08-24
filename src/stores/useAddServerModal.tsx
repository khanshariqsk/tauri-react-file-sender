import { create } from "zustand";

interface AddServerModalState {
  open: boolean;
  setOpen: (open: boolean) => void;
}

export const useAddServerModalStore = create<AddServerModalState>((set) => ({
  open: false,
  setOpen: (open: boolean) => set({ open }),
}));
