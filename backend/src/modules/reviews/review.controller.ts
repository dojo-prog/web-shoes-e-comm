import { Controller } from "../../types/handlers";
import * as reviewService from "./review.service";

export const getUserProductReviews: Controller = async (req, res, next) => {
  try {
    const user = req.user;

    const userReviews = await reviewService.getUserProductReviews(user!.id);

    res.status(200).json({ success: true, userReviews });
  } catch (error) {
    next(error);
  }
};

export const getProductReviews: Controller = async (req, res, next) => {
  try {
    const user = req.user;
    const productId = req.params.productId as string;

    const productReviews = await reviewService.getProductReviews(productId);

    res.status(200).json({ success: true, productReviews });
  } catch (error) {
    next(error);
  }
};

export const createProductReview: Controller = async (req, res, next) => {
  try {
    const user = req.user;
    const productId = req.params.productId as string;

    const newProductReview = await reviewService.createProductReview(
      user!.id,
      productId,
      req.body,
    );

    res
      .status(201)
      .json({ success: true, message: "Review added", newProductReview });
  } catch (error) {
    next(error);
  }
};

export const deleteProductReview: Controller = async (req, res, next) => {
  try {
    const user = req.user;
    const reviewId = req.params.reviewId as string;

    const deletedReview = await reviewService.deleteProductReview(
      user!.id,
      reviewId,
    );

    res
      .status(200)
      .json({ success: true, message: "Review removed", deletedReview });
  } catch (error) {
    next(error);
  }
};
