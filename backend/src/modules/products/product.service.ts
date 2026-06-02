import {
  addProductVariantInputs,
  ProductInputs,
  updateQuantityInputs,
} from "@web-shoes-e-comm/shared";

// Public endpoints
export const getAllProducts = async () => {};
export const getProductById = async (productId: string) => {};
export const getFeaturedProducts = async () => {};
export const getNewArrivals = async () => {};
export const getSearchedProducts = async (searchQuery: string) => {};

// Admin endpoints
export const createProduct = async (payload: ProductInputs) => {};
export const updateProduct = async (
  productId: string,
  modified: Partial<ProductInputs>,
) => {};
export const deleteProduct = async (productId: string) => {};

// Product images
export const addProductImages = async (productId: string) => {};
export const removeProductImage = async (imageId: string) => {};

// Product variants
export const addProductVariant = async (
  productId: string,
  payload: addProductVariantInputs,
) => {};
export const updateStock = async (
  variantId: string,
  payload: updateQuantityInputs,
) => {};
export const removeProductVariant = async (variantId: string) => {};
