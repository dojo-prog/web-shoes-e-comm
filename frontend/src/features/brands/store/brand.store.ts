import { create } from "zustand";
import type { BrandState } from "../types/brand.types";
import getErrorMessage from "../../../utils/error-handler";
import * as brandService from "../service/brand.service";
import { toast } from "react-toastify";

const useBrandStore = create<BrandState>((set, get) => ({
  brands: [],

  fetchingBrands: false,
  loading: false,

  fetchAllBrands: async () => {
    try {
      const brands = await brandService.fetchAllBrands();

      set({ brands });
    } catch (error) {
      const message = getErrorMessage(error);

      console.error("fetchAllBrands error:", { error, message });
    }
  },

  addBrand: async (inputs) => {
    set({ loading: true });
    try {
      const newBrand = await brandService.addBrand(inputs);

      set((state) => ({
        brands: [...state.brands, newBrand],
      }));
      toast.success("Brand added");
    } catch (error) {
      const message = getErrorMessage(error);

      toast.error(message);
      console.error("addBrand error:", { error, message });
    } finally {
      set({ loading: false });
    }
  },

  updateBrand: async (brandId, inputs) => {
    set({ loading: true });
    try {
      const updatedBrand = await brandService.updateBrand(brandId, inputs);

      set((state) => ({
        brands: state.brands.map((b) => (b.id === brandId ? updatedBrand : b)),
      }));
      toast.success("Brand updated");
    } catch (error) {
      const message = getErrorMessage(error);

      toast.error(message);
      console.error("updateBrand error:", { error, message });
    } finally {
      set({ loading: false });
    }
  },

  removeBrand: async (brandId: string) => {
    try {
      await brandService.removeBrand(brandId);

      set((state) => ({
        brands: state.brands.filter((b) => b.id !== brandId),
      }));
      toast.success("Brand removed");
    } catch (error) {
      const message = getErrorMessage(error);

      toast.error(message);
      console.error("updateBrand error:", { error, message });
    }
  },
}));

export default useBrandStore;
