import { create } from "zustand";
import type { ProductState } from "../types/product.types";
import getErrorMessage from "../../../utils/error-handler";
import * as productService from "../service/product.service";
import { toast } from "react-toastify";
import type { Product } from "@web-shoes-e-comm/shared";

const useProductStore = create<ProductState>((set, get) => ({
  products: [],

  fetchingProducts: false,
  loading: false,

  fetchAllProducts: async () => {
    set({ fetchingProducts: true });
    try {
      const products: Product[] = await productService.fetchAllProducts();

      set({ products });
    } catch (error) {
      const message = getErrorMessage(error);

      console.error("fetchAllProducts error", { error, message });
    } finally {
      set({ fetchingProducts: false });
    }
  },

  createProduct: async (inputs) => {
    try {
      const newProduct: Product = await productService.createProduct(inputs);

      set((state) => ({
        products: [...state.products, newProduct],
      }));
      toast.success("Product added");
    } catch (error) {
      const message = getErrorMessage(error);

      toast.error(message);
      console.error("createProduct error:", { error, message });
    }
  },

  updateProduct: async () => {},

  removeProduct: async () => {},
}));

export default useProductStore;
