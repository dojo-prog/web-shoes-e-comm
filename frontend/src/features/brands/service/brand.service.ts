import type { Brand, BrandInput } from "@web-shoes-e-comm/shared";
import axios from "../../../lib/axios";

export const fetchAllBrands = async (): Promise<Brand[]> => {
  const res = await axios.get("/brands");

  return res.data.brands;
};

export const addBrand = async (inputs: BrandInput): Promise<Brand> => {
  const res = await axios.post("/brands/admin", inputs);

  return res.data.newBrand;
};

export const updateBrand = async (
  brandId: string,
  inputs: BrandInput,
): Promise<Brand> => {
  const res = await axios.put(`/brands/admin/${brandId}`, inputs);

  return res.data.updatedBrand;
};

export const removeBrand = async (brandId: string): Promise<Brand> => {
  const res = await axios.delete(`/brands/admin/${brandId}`);

  return res.data.deletedBrand;
};
