import { CategoryInput } from "@web-shoes-e-comm/shared";

export const findAll = async () => {};
export const findByName = async (name: string) => {};
export const create = async (payload: CategoryInput) => {};
export const findByIdAndUpdate = async (
  categoryId: string,
  changes: Partial<CategoryInput>,
) => {};
export const findByIdAndDelete = async (categoryId: string) => {};
