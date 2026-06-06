import { create } from "zustand";
import type { CategoryState } from "../types/category.types";

const useCategoryStore = create<CategoryState>((set) => ({
  categories: [],

  fetchingCategories: false,
  loading: false,
  removing: [],

  fetchAllCategories: async () => {},
  addCategory: async (inputs) => {},
  updateCategory: async (categoryId, inputs) => {},
  removeCategory: async (categoryId) => {},
}));

export default useCategoryStore;
