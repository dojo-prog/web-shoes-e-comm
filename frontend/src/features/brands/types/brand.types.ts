import type { Brand } from "@web-shoes-e-comm/shared";
import type { BrandInput } from "../../../schemas/brand";

export interface BrandState {
  brands: Brand[];

  fetchingBrands: boolean;
  loading: boolean;
  removing: string[];

  fetchAllBrands: () => Promise<void>;
  addBrand: (inputs: BrandInput) => Promise<void>;
  updateBrand: (brandId: string, inputs: BrandInput) => Promise<void>;
  removeBrand: (brandId: string) => Promise<void>;
}
