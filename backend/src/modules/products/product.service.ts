import {
  AddProductVariantInputs,
  capitalize,
  generateSlug,
  Product,
  ProductFilters,
  ProductImage,
  ProductInputs,
  ProductVariant,
  UpdateQuantityInputs,
} from "@web-shoes-e-comm/shared";
import * as productModel from "./product.model";
import AppError from "../../utils/AppError";
import uploadImage from "../../storage/handlers/uploadImage";
import deleteImage from "../../storage/handlers/deleteImage";

// Public endpoints
export const getAllProducts = async (): Promise<Product[]> => {
  return await productModel.findAll();
};

export const getFeaturedProducts = async (): Promise<Product[]> => {
  return productModel.findFeatured();
};

export const getNewArrivals = async (): Promise<Product[]> => {
  return await productModel.findNewArrivals();
};

export const getSearchedProducts = async (
  searchQuery: string,
): Promise<Product[]> => {
  return await productModel.findSearched(searchQuery);
};

export const getProductById = async (productId: string): Promise<Product> => {
  const product = await productModel.findById(productId);

  if (!product) {
    throw new AppError("Product not found", 404);
  }

  return product;
};

// Admin endpoints
export const countProducts = async (filters: ProductFilters) => {
  return await productModel.count(filters);
};

export const createProduct = async (
  inputs: ProductInputs,
  thumbnail?: Express.Multer.File,
): Promise<Product> => {
  const { brand_id, category_id, name, description, price, gender, status } =
    inputs;

  let payload: ProductInputs = {
    brand_id,
    category_id,
    name: capitalize(name),
    slug: generateSlug(name),
    description,
    price,
    gender,
    status,
  };

  if (thumbnail) {
    const { path, url } = await uploadImage(
      thumbnail,
      "product-thumbnails",
      "product/thumbnails",
    );

    payload.thumbnail_url = url;
    payload.thumbnail_path = path;
  }

  const newProduct = await productModel.create(payload);

  return newProduct;
};

export const updateProduct = async (
  productId: string,
  modified: Partial<ProductInputs>,
  thumbnail?: Express.Multer.File,
): Promise<Product> => {
  const product = await productModel.findById(productId);

  if (!product) {
    throw new AppError("Product not found", 404);
  }

  let changes: Partial<ProductInputs> = {};

  const compareKeys = Object.keys(modified) as (keyof Partial<ProductInputs>)[];

  compareKeys.forEach((k) => {
    if (product[k] !== modified[k]) {
      changes[k] = modified[k] as any;
    }
  });

  if (thumbnail) {
    const { path, url } = await uploadImage(
      thumbnail,
      "product-thumbnails",
      "product/thumbnails",
    );

    changes.thumbnail_url = url;
    changes.thumbnail_path = path;

    if (product.thumbnail_path) {
      await deleteImage("product-thumbnails", product.thumbnail_path);
    }
  }

  if (Object.keys(changes).length === 0) {
    throw new AppError("No changes has been made", 400);
  }

  const updatedProduct = await productModel.updateById(productId, changes);

  return updatedProduct;
};

export const deleteProduct = async (productId: string): Promise<Product> => {
  const deletedProduct = await productModel.deleteById(productId);

  if (!deletedProduct) {
    throw new AppError("Product not found", 404);
  }

  return deletedProduct;
};

// Product images
export const addProductImages = async (
  productId: string,
  images: Express.Multer.File[],
): Promise<ProductImage[]> => {
  return await Promise.all(
    images.map(async (image) => {
      const initialImage = await productModel.addImage({
        product_id: productId,
      });

      const upload = await uploadImage(
        image,
        "product-images",
        `product/images/${initialImage.id}`,
      );

      return productModel.updateImage({
        id: initialImage.id,
        product_id: productId,
        image_url: upload.url,
        image_path: upload.path,
      });
    }),
  );
};

export const removeProductImage = async (
  imageId: string,
): Promise<ProductImage> => {
  const removedImage = await productModel.removeImage(imageId);

  if (!removedImage) {
    throw new AppError("Product not found", 404);
  }

  return removedImage;
};

// Product variants
export const addProductVariant = async (
  productId: string,
  payload: AddProductVariantInputs,
): Promise<ProductVariant> => {
  const { size, color, stock_quantity } = payload;

  const existing = await productModel.findVariant({
    product_id: productId,
    size,
    color,
  });

  if (existing) {
    throw new AppError(
      `A variant with the size (${size}) and color (${color}) already exists`,
      400,
    );
  }

  const variantPayload = {
    product_id: productId,
    size,
    color,
    stock_quantity,
  };

  const newProductVariant = await productModel.addVariant(variantPayload);

  return newProductVariant;
};

export const updateStock = async (
  variantId: string,
  payload: UpdateQuantityInputs,
) => {
  const variant = await productModel.findVariantById(variantId);

  if (!variant) {
    throw new AppError("Product variant not found", 404);
  }

  if (payload.stock_quantity === variant.stock_quantity) {
    throw new AppError("No changes detected in stock quantity", 400);
  }

  const updatedVariant = await productModel.updateStock(variantId, payload);

  return updatedVariant;
};

export const removeProductVariant = async (variantId: string) => {
  const deletedVariant = await productModel.removeVariant(variantId);

  if (!deletedVariant) {
    throw new AppError("Product variant not found", 404);
  }

  return deletedVariant;
};
