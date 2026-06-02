import {
  capitalize,
  Category,
  CategoryInput,
  generateSlug,
} from "@web-shoes-e-comm/shared";
import * as categoryModel from "./category.model";
import AppError from "../../utils/AppError";

export const getAllCategories = async (): Promise<Category[]> => {
  const categories = await categoryModel.findAll();

  return categories;
};

export const getCategoryById = async (
  categoryId: string,
): Promise<Category> => {
  const category = await categoryModel.findById(categoryId);

  return category;
};

export const createCategory = async (
  inputs: CategoryInput,
): Promise<Category> => {
  const { name } = inputs;

  const existing = await categoryModel.findByName(name);

  if (existing) {
    throw new AppError(`Category (${name}) already exists`, 400);
  }

  const payload = {
    name: capitalize(name),
    slug: generateSlug(name),
  };

  const newCategory = await categoryModel.create(payload);

  return newCategory;
};

export const updateCategory = async (
  categoryId: string,
  inputs: CategoryInput,
): Promise<Category> => {
  const category = await categoryModel.findById(categoryId);

  if (!category) {
    throw new AppError("Category not found", 404);
  }

  let changes: Partial<CategoryInput> = {};

  const compareKeys = Object.keys(inputs) as (keyof CategoryInput)[];

  compareKeys.forEach((k) => {
    if (category[k] !== inputs[k]) {
      changes[k] = inputs[k];
    }
  });

  if (changes.name) {
    changes.name = capitalize(changes.name);
    changes.slug = generateSlug(changes.name);
  }

  if (Object.keys(changes).length === 0) {
    throw new AppError("No changes has been made", 400);
  }

  const updatedCategory = await categoryModel.findByIdAndUpdate(
    categoryId,
    changes,
  );

  return updatedCategory;
};

export const deleteCategory = async (categoryId: string): Promise<Category> => {
  const deletedCategory = await categoryModel.findByIdAndDelete(categoryId);

  if (!categoryId) {
    throw new AppError("Category not found", 404);
  }

  return deletedCategory;
};
