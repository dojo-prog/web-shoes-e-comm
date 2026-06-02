import { Controller } from "../../types/handlers";

// Public endpoints
export const getAllProducts: Controller = async (req, res, next) => {};
export const getProductById: Controller = async (req, res, next) => {};
export const getFeaturedProducts: Controller = async (req, res, next) => {};
export const getNewArrivals: Controller = async (req, res, next) => {};
export const getSearchedProducts: Controller = async (req, res, next) => {};

// Admin endpoints
export const createProduct: Controller = async (req, res, next) => {};
export const updateProduct: Controller = async (req, res, next) => {};
export const deleteProduct: Controller = async (req, res, next) => {};

// Product images
export const addProductImages: Controller = async (req, res, next) => {};
export const removeProductImage: Controller = async (req, res, next) => {};

// Product variants
export const addProductVariant: Controller = async (req, res, next) => {};
export const updateStock: Controller = async (req, res, next) => {};
export const removeProductVariant: Controller = async (req, res, next) => {};
