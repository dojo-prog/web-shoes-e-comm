import { create } from "zustand";
import type { ProductState } from "../types/product.types";
import getErrorMessage from "../../../utils/error-handler";
import * as productService from "../service/product.service";

const useProductStore = create<ProductState>((set, get) => ({
  products: [],

  fetchingProducts: false,
  loading: false,

  fetchAllProducts: async () => {
    set({ fetchingProducts: true });
    try {
      const products = await productService.fetchAllProducts();

      set({ products });
    } catch (error) {
      const message = getErrorMessage(error);

      console.error("fetchAllProducts error", { error, message });
    } finally {
      set({ fetchingProducts: false });
    }
  },

  createProduct: async () => {},
  updateProduct: async () => {},
  removeProduct: async () => {},
}));

export default useProductStore;
