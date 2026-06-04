import { z } from "zod";

export const AddressSchema = z.object({
  id: z.string().uuid(),
  user_id: z.string().uuid(),
  receiver_name: z.string(),
  phone: z.string(),
  region: z.string(),
  province: z.string(),
  city: z.string(),
  barangay: z.string(),
  postal_code: z.string(),
  street_address: z.string(),
  is_default: z.boolean(),
  updated_at: z.string(),
  created_at: z.string(),
});

export const AddressInputSchema = z.object({
  receiver_name: z
    .string()
    .trim()
    .min(1, { message: "Receiver name is required" })
    .max(100, { message: "Receiver name cannot exceed 100 characters" }),

  phone: z.string().regex(/^(09|\+639)\d{9}$/, {
    message: "Invalid PH phone number",
  }),

  region: z.string().trim().min(1, { message: "Region is required" }),

  province: z.string().trim().min(1, { message: "Province is required" }),

  city: z.string().trim().min(1, { message: "City is required" }),

  barangay: z.string().trim().min(1, { message: "Barangay is required" }),

  postal_code: z
    .string()
    .trim()
    .min(1, { message: "Postal code is required" })
    .max(10, { message: "Postal code is too long" }),

  street_address: z
    .string()
    .trim()
    .min(1, { message: "Street address is required" })
    .max(255, { message: "Street address too long" }),
});
