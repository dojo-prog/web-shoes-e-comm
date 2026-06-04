import { z } from "zod";
import {
  AddressInputSchema,
  AddressSchema,
} from "../schemas/address.validator";

export type Address = z.infer<typeof AddressSchema>;

export type AddAddressInputs = z.infer<typeof AddressInputSchema>;

export interface UpdateAddressInputs extends AddAddressInputs {}
