import { create } from "zustand";
import type { BrandState } from "../types/brand.types";

const useBrandStore = create<BrandState>((set, get) => ({
  brands: [],

  fetchingBrands: false,
  loading: false,

  fetchAllBrands: async () => {},
  addBrand: async () => {},
  updateBrand: async () => {},
  removeBrand: async () => {},
}));

export default useBrandStore;
