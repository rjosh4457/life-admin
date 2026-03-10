import { create } from "zustand";

type ModalName = "addTask" | "editTask" | "deleteTask";

type ModalStore = {
  openModals: Record<ModalName, boolean>;
  openModal: (name: ModalName) => void;
  closeModal: (name: ModalName) => void;
};

export const useModalStore = create<ModalStore>((set) => ({
  openModals: {
    addTask: false,
    editTask: false,
    deleteTask: false,
  },
  openModal: (name) =>
    set((state) => ({
      openModals: { ...state.openModals, [name]: true },
    })),
  closeModal: (name) =>
    set((state) => ({
      openModals: { ...state.openModals, [name]: false },
    })),
}));
