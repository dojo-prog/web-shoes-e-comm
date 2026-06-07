import type { Category, CategoryInput } from "@web-shoes-e-comm/shared";
import axios from "../../../lib/axios";

export const fetchAllCategories = async (): Promise<Category[]> => {
  const res = await axios.get("/categories");

  return res.data.categories;
};

export const addCategory = async (inputs: CategoryInput): Promise<Category> => {
  const res = await axios.post("/categories/admin", inputs);

  return res.data.newCategory;
};

export const updateCategory = async (
  categoryId: string,
  inputs: CategoryInput,
): Promise<Category> => {
  const res = await axios.put(`/categories/admin/${categoryId}`, inputs);

  return res.data.updatedCategory;
};

export const removeCategory = async (categoryId: string): Promise<void> => {
  await axios.delete(`/categories/admin/${categoryId}`);
};
