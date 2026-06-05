import type { Brand, Product } from "@web-shoes-e-comm/shared/dist";

export interface ModalState {
  productModalOpen: boolean;
  selectedProduct: Product | null;
  openProductModal: (product?: Product) => void;
  closeProductModal: () => void;

  brandModalOpen: boolean;
  selectedBrand: Brand | null;
  openBrandModal: (brand?: Brand) => void;
  closeBrandModal: () => void;
}
