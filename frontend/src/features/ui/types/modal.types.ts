import type { Brand, Product } from "@web-shoes-e-comm/shared/dist";

type ModalType = "create" | "update";

export interface ModalState {
  productModalOpen: boolean;
  selectedProduct: Product | null;
  openProductModal: (product?: Product) => void;
  closeProductModal: () => void;

  brandModalOpen: boolean;
  brandModalType: ModalType | null;
  selectedBrand: Brand | null;
  openBrandModal: (type: ModalType, brand?: Brand) => void;
  closeBrandModal: () => void;
}
