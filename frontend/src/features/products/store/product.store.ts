import { create } from "zustand";
import type { ProductState } from "../types/product.types";

const useProductStore = create<ProductState>((set, get) => ({
  products: [],

  fetchingProducts: false,
  loading: false,

  fetchAllProducts: async () => {},

  createProduct: async () => {},
  updateProduct: async () => {},
  removeProduct: async () => {},
}));

export default useProductStore;
