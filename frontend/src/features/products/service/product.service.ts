import type { Product, ProductInputs } from "@web-shoes-e-comm/shared";
import axios from "../../../lib/axios";

export const fetchAllProducts = async (): Promise<Product[]> => {
  const res = await axios.get("/products");

  return res.data.products;
};

export const createProduct = async (inputs: ProductInputs) => {};

export const updateProduct = async (
  productId: string,
  inputs: ProductInputs,
) => {};

export const removeProduct = async (productId: string) => {};
