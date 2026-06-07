import { create } from "zustand";
import type { CategoryState } from "../types/category.types";
import getErrorMessage from "../../../utils/error-handler";
import { toast } from "react-toastify";
import * as categoryService from "../service/category.service";

const useCategoryStore = create<CategoryState>((set) => ({
  categories: [],

  fetchingCategories: false,
  loading: false,
  removing: [],

  fetchAllCategories: async () => {
    set({ fetchingCategories: true });
    try {
      const categories = await categoryService.fetchAllCategories();

      set({ categories });
    } catch (error) {
      const message = getErrorMessage(error);

      toast.error(message);
      console.error("fetchAllCategories error:", { error, message });
    } finally {
      set({ fetchingCategories: false });
    }
  },

  addCategory: async (inputs) => {
    set({ loading: true });
    try {
      const newCategory = await categoryService.addCategory(inputs);

      set((state) => ({
        categories: [...state.categories, newCategory],
      }));
      toast.success("Category added");
    } catch (error) {
      const message = getErrorMessage(error);

      toast.error(message);
      console.error("name", { error, message });
    } finally {
      set({ loading: false });
    }
  },

  updateCategory: async (categoryId, inputs) => {
    set({ loading: true });
    try {
      const updatedCategory = await categoryService.updateCategory(
        categoryId,
        inputs,
      );

      set((state) => ({
        categories: state.categories.map((c) =>
          c.id === categoryId ? updatedCategory : c,
        ),
      }));
      toast.success("Category updated");
    } catch (error) {
      const message = getErrorMessage(error);

      toast.error(message);
      console.error("name", { error, message });
    } finally {
      set({ loading: false });
    }
  },

  removeCategory: async (categoryId) => {
    set((state) => ({
      removing: [...state.removing, categoryId],
    }));

    try {
      await categoryService.removeCategory(categoryId);
      toast.success("Category removed");
      set((state) => ({
        categories: state.categories.filter((c) => c.id !== categoryId),
      }));
    } catch (error) {
      const message = getErrorMessage(error);

      toast.error(message);
      console.error("name", { error, message });
    } finally {
      set((state) => ({
        removing: state.removing.filter((id) => id !== categoryId),
      }));
    }
  },
}));

export default useCategoryStore;
