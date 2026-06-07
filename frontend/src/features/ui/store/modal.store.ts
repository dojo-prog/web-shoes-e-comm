import { create } from "zustand";
import type { ModalState } from "../types/modal.types";

const useModalStore = create<ModalState>((set) => ({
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
  brandModalType: "create",
  selectedBrand: null,

  openBrandModal: (type, brand) => {
    if (brand) {
      set({ selectedBrand: brand });
    }

    set({ brandModalType: type, brandModalOpen: true });
  },
  closeBrandModal: () => {
    set({ selectedBrand: null, brandModalOpen: false });
  },

  // Category
  categoryModalOpen: false,
  categoryModalType: "create",
  selectedCategory: null,

  openCategoryModal: (type, category) => {
    if (category) {
      set({ selectedCategory: category });
    }

    set({ categoryModalType: type, categoryModalOpen: true });
  },
  closeCategoryModal: () => {
    set({ selectedCategory: null, categoryModalOpen: false });
  },
}));

export default useModalStore;
