import { create } from "zustand";
import type { ModalState } from "../types/modal.types";

const useModalStore = create<ModalState>((set, get) => ({
  productModalOpen: false,
  selectedProduct: null,

  openProductModal: (product) => {
    if (product) {
      set({ selectedProduct: product });
    }

    set({ productModalOpen: true });
  },
  closeProductModal: () => {
    set({ selectedProduct: null, productModalOpen: false });
  },
}));

export default useModalStore;
