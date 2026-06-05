import type { Product } from "@web-shoes-e-comm/shared/dist";

export interface ModalState {
  productModalOpen: boolean;
  selectedProduct: Product | null;

  openProductModal: (product?: Product) => void;
  closeProductModal: () => void;
}
