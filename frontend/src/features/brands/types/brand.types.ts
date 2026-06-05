import type { Brand, BrandInput } from "@web-shoes-e-comm/shared";

export interface BrandState {
  brands: Brand[];

  fetchingBrands: boolean;
  loading: boolean;

  fetchAllBrands: () => Promise<void>;
  addBrand: (inputs: BrandInput) => Promise<void>;
  updateBrand: (brandId: string, inputs: BrandInput) => Promise<void>;
  removeBrand: (brandId: string) => Promise<void>;
}
