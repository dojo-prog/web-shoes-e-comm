import { Controller } from "../../types/handlers";
import AppError from "../../utils/AppError";
import * as productService from "./product.service";

// Public endpoints
export const getAllProducts: Controller = async (req, res, next) => {
  try {
    const products = await productService.getAllProducts();

    res.status(200).json({ success: true, products });
  } catch (error) {
    next(error);
  }
};

export const getProductById: Controller = async (req, res, next) => {
  try {
    const productId = req.params.productId;

    const product = await productService.getProductById(productId as string);

    res.status(200).json({ success: true, product });
  } catch (error) {
    next(error);
  }
};

export const getFeaturedProducts: Controller = async (req, res, next) => {
  try {
    const featuredProducts = await productService.getFeaturedProducts();

    res.status(200).json({ success: true, featuredProducts });
  } catch (error) {
    next();
  }
};

export const getNewArrivals: Controller = async (req, res, next) => {
  try {
    const newArrivals = await productService.getNewArrivals();

    res.status(200).json({ success: true, newArrivals });
  } catch (error) {
    next(error);
  }
};

export const getSearchedProducts: Controller = async (req, res, next) => {
  try {
    const search = req.params.search;

    const searchedProducts = await productService.getSearchedProducts(
      search as string,
    );

    res.status(200).json({ success: true, searchedProducts });
  } catch (error) {}
};

// Admin endpoints
export const countProducts: Controller = async (req, res, next) => {
  try {
    const count = await productService.countProducts(req.body);

    res.status(200).json({ success: true, count });
  } catch (error) {
    next(error);
  }
};

export const createProduct: Controller = async (req, res, next) => {
  try {
    const thumbnail = req.file;

    const newProduct = await productService.createProduct(req.body, thumbnail);

    res
      .status(201)
      .json({ success: true, message: "Product created", newProduct });
  } catch (error) {
    next(error);
  }
};

export const updateProduct: Controller = async (req, res, next) => {
  try {
    const thumbnail = req.file;
    const productId = req.params.productId;

    const updatedProduct = await productService.updateProduct(
      productId as string,
      req.body,
      thumbnail,
    );

    res
      .status(200)
      .json({ success: true, message: "Product updated", updatedProduct });
  } catch (error) {
    next(error);
  }
};

export const deleteProduct: Controller = async (req, res, next) => {
  try {
    const productId = req.params.productId;

    const deletedProduct = await productService.deleteProduct(
      productId as string,
    );

    res
      .status(200)
      .json({ success: true, message: "Product removed", deletedProduct });
  } catch (error) {
    next(error);
  }
};

// Product images
export const addProductImages: Controller = async (req, res, next) => {
  try {
    const images = req.files as Express.Multer.File[];
    const productId = req.params.productId as string;

    const productImages = await productService.addProductImages(
      productId,
      images,
    );

    res.status(201).json({
      success: true,
      message: "Product image(s) uploaded",
      productImages,
    });
  } catch (error) {
    next(error);
  }
};

export const removeProductImage: Controller = async (req, res, next) => {
  try {
    const imageId = req.params.imageId;

    const removedProductImage = await productService.removeProductImage(
      imageId as string,
    );

    res
      .status(200)
      .json({ success: true, message: "Image removed", removedProductImage });
  } catch (error) {
    next(error);
  }
};

// Product variants
export const addProductVariant: Controller = async (req, res, next) => {
  try {
    const productId = req.params.productId as string;

    const newProductVariant = await productService.addProductVariant(
      productId,
      req.body,
    );

    res.status(201).json({
      success: true,
      message: "Product variant added",
      newProductVariant,
    });
  } catch (error) {
    next(error);
  }
};

export const updateStock: Controller = async (req, res, next) => {
  try {
    const variantId = req.params.variantId as string;

    const updatedVariant = await productService.updateStock(
      variantId,
      req.body,
    );

    res.status(200).json({
      success: true,
      message: "Variant stock updated",
      updatedVariant,
    });
  } catch (error) {
    next(error);
  }
};

export const removeProductVariant: Controller = async (req, res, next) => {
  try {
    const variantId = req.params.variantId as string;

    const deletedVariant = await productService.removeProductVariant(variantId);

    res.status(200).json({
      success: true,
      message: "Product variant removed",
      deletedVariant,
    });
  } catch (error) {
    next(error);
  }
};
