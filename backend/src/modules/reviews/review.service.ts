import {
  CreateProductReviewInputs,
  FullReview,
} from "@web-shoes-e-comm/shared";
import * as reviewModel from "./review.model";

export const getUserProductReviews = async (
  userId: string,
): Promise<FullReview[]> => {
  return await reviewModel.findAllUserReviews(userId);
};

export const getProductReviews = async (
  productId: string,
): Promise<FullReview[]> => {
  return await reviewModel.findAllProductReviews(productId);
};

export const createProductReview = async (
  userId: string,
  productId: string,
  inputs: CreateProductReviewInputs,
): Promise<FullReview> => {
  return await reviewModel.create(userId, productId, inputs);
};

export const deleteProductReview = async (
  userId: string,
  reviewId: string,
): Promise<FullReview> => {
  return await reviewModel.deleteById(userId, reviewId);
};
