import { Controller } from "../../types/handlers";
import * as categoryService from "./category.service";

export const getAllCategories: Controller = async (req, res, next) => {
  try {
    const categories = await categoryService.getAllCategories();

    res.status(200).json({ success: true, categories });
  } catch (error) {
    next(error);
  }
};

export const getCategoryById: Controller = async (req, res, next) => {
  try {
    const categoryId = req.params.categoryId;

    const category = await categoryService.getCategoryById(
      categoryId as string,
    );

    res.status(200).json({ success: true, category });
  } catch (error) {
    next(error);
  }
};

export const createCategory: Controller = async (req, res, next) => {
  try {
    const newCategory = await categoryService.createCategory(req.body);

    res
      .status(201)
      .json({ success: true, message: "Category created", newCategory });
  } catch (error) {
    next(error);
  }
};

export const updateCategory: Controller = async (req, res, next) => {
  try {
    const categoryId = req.params.categoryId;

    const updatedCategory = await categoryService.updateCategory(
      categoryId as string,
      req.body,
    );

    res
      .status(200)
      .json({ success: true, message: "Category updated", updatedCategory });
  } catch (error) {
    next(error);
  }
};

export const deleteCategory: Controller = async (req, res, next) => {
  try {
    const categoryId = req.params.categoryId;

    const deletedCategory = await categoryService.deleteCategory(
      categoryId as string,
    );

    res
      .status(200)
      .json({ success: true, message: "Category removed", deletedCategory });
  } catch (error) {
    next(error);
  }
};
