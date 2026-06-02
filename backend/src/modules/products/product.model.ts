import { ProductInputs } from "@web-shoes-e-comm/shared";

export const findAll = async () => {};
export const findFeatured = async () => {};
export const findNewArrivals = async () => {};
export const findSearched = async (query: string) => {};
export const findById = async (productId: string) => {};

export const create = async (payload: ProductInputs) => {};

export const updateById = async (
  productId: string,
  changes: Partial<ProductInputs>,
) => {};
export const deleteById = async (productId: string) => {};

// Images
export const addImage = async () => {};
export const removeImage = async () => {};

// Variant
export const addVariant = async () => {};
export const updateStock = async () => {};
export const removeVariant = async () => {};
