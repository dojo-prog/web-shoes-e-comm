import { z } from "zod";
import {
  BaseReviewSchema,
  CreateProductReviewInputSchema,
  FullReviewSchema,
} from "../schemas/review.validator";

export type BaseReview = z.infer<typeof BaseReviewSchema>;
export type FullReview = z.infer<typeof FullReviewSchema>;

export type CreateProductReviewInputs = z.infer<
  typeof CreateProductReviewInputSchema
>;
