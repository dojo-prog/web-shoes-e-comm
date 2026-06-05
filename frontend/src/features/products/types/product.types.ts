import type { Product, ProductInputs } from "@web-shoes-e-comm/shared";

export interface ProductState {
  products: Product[];

  fetchingProducts: boolean;
  loading: boolean;

  fetchAllProducts: () => Promise<void>;

  createProduct: (inputs: ProductInputs) => Promise<void>;
  updateProduct: (productId: string, inputs: ProductInputs) => Promise<void>;
  removeProduct: (productId: string) => Promise<void>;
}
