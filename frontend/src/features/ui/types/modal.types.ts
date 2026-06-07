import type { Brand, Category, Product } from "@web-shoes-e-comm/shared/dist";

type ModalType = "create" | "update";

export interface ModalState {
  productModalOpen: boolean;
  selectedProduct: Product | null;
  openProductModal: (product?: Product) => void;
  closeProductModal: () => void;

  brandModalOpen: boolean;
  brandModalType: ModalType;
  selectedBrand: Brand | null;
  openBrandModal: (type: ModalType, brand?: Brand) => void;
  closeBrandModal: () => void;

  categoryModalOpen: boolean;
  categoryModalType: ModalType;
  selectedCategory: Category | null;
  openCategoryModal: (type: ModalType, category?: Category) => void;
  closeCategoryModal: () => void;
}
