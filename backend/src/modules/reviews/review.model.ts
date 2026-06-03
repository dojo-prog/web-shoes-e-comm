import { CreateProductReviewInputs } from "@web-shoes-e-comm/shared";

export const findAllUserReviews = async (userId: string) => {};
export const findAllProductReviews = async (productId: string) => {};
export const findById = async (reviewId: string) => {};
export const create = async (
  userId: string,
  productId: string,
  payload: CreateProductReviewInputs,
) => {};
export const deleteById = (userId: string, reviewId: string) => {};
