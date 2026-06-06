import {
  Brand,
  BrandInput,
  CreateBrandInput,
  UpdateBrandInput,
} from "@web-shoes-e-comm/shared";
import * as brandModel from "./brand.model";
import AppError from "../../utils/AppError";
import uploadImage from "../../storage/handlers/uploadImage";
import deleteImage from "../../storage/handlers/deleteImage";

export const getAllBrands = async (): Promise<Brand[]> => {
  const brands = await brandModel.findAll();

  return brands;
};

export const getBrandById = async (brandId: string): Promise<Brand> => {
  const brand = await brandModel.findById(brandId);

  return brand;
};

export const createBrand = async (
  inputs: CreateBrandInput,
  logo?: Express.Multer.File,
): Promise<Brand> => {
  const { name } = inputs;

  const existing = await brandModel.findByName(name);

  if (existing) {
    throw new AppError(`A brand with the name ${name} already exists`, 400);
  }

  let logo_url = null;
  let logo_path = null;

  if (logo) {
    const { path, url } = await uploadImage(logo, "brand-logos", "brands");

    logo_url = url;
    logo_path = path;
  }

  const payload = {
    name,
    logo_url,
    logo_path,
  };

  const newBrand = await brandModel.create(payload);

  return newBrand;
};

export const updateBrand = async (
  brandId: string,
  inputs: UpdateBrandInput,
  logo?: Express.Multer.File,
): Promise<Brand> => {
  const brand = await brandModel.findById(brandId);

  if (!brand) {
    throw new AppError("Brand not found", 404);
  }

  let changes: Partial<UpdateBrandInput> = {};

  const compareKeys = Object.keys(inputs) as (keyof UpdateBrandInput)[];

  compareKeys.forEach((k) => {
    if (brand[k] !== inputs[k]) {
      changes[k] = inputs[k] as any;
    }
  });

  if (logo) {
    const { path, url } = await uploadImage(logo, "brand-logos", "brands");

    changes.logo_url = url;
    changes.logo_path = path;

    if (brand.logo_path) {
      await deleteImage("brand-logos", brand.logo_path);
    }
  }

  const changesKeys = Object.keys(changes) as (keyof UpdateBrandInput)[];

  if (changesKeys.length === 0) {
    throw new AppError("No changes has been made", 400);
  }

  const updatedBrand = await brandModel.update(brandId, changes);

  return updatedBrand;
};

export const deleteBrand = async (brandId: string): Promise<Brand> => {
  const brand = await brandModel.findById(brandId);

  if (!brand) {
    throw new AppError("Brand not found", 404);
  }

  await brandModel.findByIdAndDelete(brandId);

  return brand;
};
