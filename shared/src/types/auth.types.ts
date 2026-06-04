import { z } from "zod";
import {
  LoginSchema,
  RegisterSchema,
  UserSchema,
} from "../schemas/auth.validator";

export type User = z.infer<typeof UserSchema>;

export type LoginInputs = z.infer<typeof LoginSchema>;

export type RegisterInputs = z.infer<typeof RegisterSchema>;
