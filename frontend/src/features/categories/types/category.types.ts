import type { Category, CategoryInput } from "@web-shoes-e-comm/shared";

export interface CategoryState {
  categories: Category[];

  fetchingCategories: boolean;
  loading: boolean;
  removing: string[];

  fetchAllCategories: () => Promise<void>;
  addCategory: (inputs: CategoryInput) => Promise<void>;
  updateCategory: (categoryId: string, inputs: CategoryInput) => Promise<void>;
  removeCategory: (categoryId: string) => Promise<void>;
}
