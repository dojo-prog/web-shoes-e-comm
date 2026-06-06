import { create } from "zustand";
import type { ModalState } from "../types/modal.types";

const useModalStore = create<ModalState>((set, get) => ({
  // Product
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

  // Brand
  brandModalOpen: false,
  brandModalType: null,
  selectedBrand: null,

  openBrandModal: (type, brand) => {
    if (brand) {
      set({ selectedBrand: brand });
    }

    set({ brandModalType: type, brandModalOpen: true });
  },
  closeBrandModal: () => {
    set({ selectedBrand: null, brandModalType: null, brandModalOpen: false });
  },
}));

export default useModalStore;
