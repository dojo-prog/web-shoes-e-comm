import { z } from "zod";

export const UserSchema = z.object({
  id: z.string(),
  fname: z.string(),
  lname: z.string(),
  email: z.string(),
  avatar_url: z.string().nullable(),
  avatar_path: z.string().nullable(),
  role: z.string(),
  phone: z.string(),
  updated_at: z.string(),
  created_at: z.string(),
});

export const RegisterSchema = z
  .object({
    fname: z
      .string()
      .trim()
      .min(1, { message: "First name is required" })
      .max(50, { message: "First name cannot exceed 50 characters" }),

    lname: z
      .string()
      .trim()
      .min(1, { message: "Last name is required" })
      .max(50, { message: "Last name cannot exceed 50 characters" }),

    email: z
      .string()
      .trim()
      .min(1, { message: "Email is required" })
      .email({ message: "Invalid email" }),

    password: z
      .string()
      .min(6, { message: "Password must be at least 6 characters" })
      .max(50, { message: "Password cannot exceed 50 characters" }),

    confirm_password: z
      .string()
      .min(1, { message: "Confirmation password is required" }),
  })
  .refine((data) => data.password === data.confirm_password, {
    message: "Passwords don't match",
    path: ["confirm_password"],
  });

export const LoginSchema = z.object({
  email: z
    .string()
    .trim()
    .min(1, { message: "Email is required" })
    .email({ message: "Invalid email" }),

  password: z.string().min(1, { message: "Password is required" }),
});
