import { CreateProductReviewInputs } from "@web-shoes-e-comm/shared";

export const getUserProductReviews = async (userId: string) => {};
export const getProductReviews = async (productId: string) => {};
export const createProductReview = async (
  userId: string,
  productId: string,
  inputs: CreateProductReviewInputs,
) => {};
export const deleteProductReview = async (
  userId: string,
  reviewId: string,
) => {};
