import { Controller } from "../../types/handlers";
import * as brandService from "./brand.service";

export const getAllBrands: Controller = async (req, res, next) => {
  try {
    const brands = await brandService.getAllBrands();

    res.status(200).json({ success: true, brands });
  } catch (error) {
    next(error);
  }
};

export const getBrandById: Controller = async (req, res, next) => {
  try {
    const brandId = req.params.brandId;

    const brand = await brandService.getBrandById(brandId as string);

    res.status(200).json({ success: true, brand });
  } catch (error) {
    next(error);
  }
};

export const createBrand: Controller = async (req, res, next) => {
  try {
    const logo = req.file;

    const newBrand = await brandService.createBrand(req.body, logo);

    res.status(201).json({ success: true, message: "Brand created", newBrand });
  } catch (error) {
    next(error);
  }
};

export const updateBrand: Controller = async (req, res, next) => {
  try {
    const brandId = req.params.brandId;
    const logo = req.file;

    const updatedBrand = await brandService.updateBrand(
      brandId as string,
      req.body,
      logo,
    );

    res
      .status(200)
      .json({ success: true, message: "Brand updated", updatedBrand });
  } catch (error) {
    next(error);
  }
};

export const deleteBrand: Controller = async (req, res, next) => {
  try {
    const brandId = req.params.brandId;

    const deletedBrand = await brandService.deleteBrand(brandId as string);

    res
      .status(200)
      .json({ success: true, message: "Brand removed", deletedBrand });
  } catch (error) {
    next(error);
  }
};
