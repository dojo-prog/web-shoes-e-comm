import { create } from "zustand";
import type { BrandState } from "../types/brand.types";
import getErrorMessage from "../../../utils/error-handler";
import * as brandService from "../service/brand.service";
import { toast } from "react-toastify";
import useModalStore from "../../ui/store/modal.store";

const useBrandStore = create<BrandState>((set, get) => ({
  brands: [],

  fetchingBrands: false,
  loading: false,
  removing: [],

  fetchAllBrands: async () => {
    set({ fetchingBrands: true });
    try {
      const brands = await brandService.fetchAllBrands();

      set({ brands });
    } catch (error) {
      const message = getErrorMessage(error);

      console.error("fetchAllBrands error:", { error, message });
    } finally {
      set({ fetchingBrands: false });
    }
  },

  addBrand: async (inputs) => {
    set({ loading: true });
    try {
      const { name, logo } = inputs;

      const formData = new FormData();
      formData.append("name", name);
      if (logo) {
        formData.append("logo", logo);
      }

      const newBrand = await brandService.addBrand(formData);

      set((state) => ({
        brands: [...state.brands, newBrand],
      }));
      useModalStore.getState().closeBrandModal();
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
      const { name, logo } = inputs;

      const formData = new FormData();
      formData.append("name", name);
      if (logo) {
        formData.append("logo", logo);
      }

      const updatedBrand = await brandService.updateBrand(brandId, formData);

      set((state) => ({
        brands: state.brands.map((b) => (b.id === brandId ? updatedBrand : b)),
      }));
      useModalStore.getState().closeBrandModal();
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
    set((state) => ({
      removing: [...state.removing, brandId],
    }));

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
    } finally {
      set((state) => ({
        removing: state.removing.filter((id) => id === brandId),
      }));
    }
  },
}));

export default useBrandStore;
