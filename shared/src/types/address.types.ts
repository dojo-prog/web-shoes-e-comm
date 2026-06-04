import { z } from "zod";
import { AddressInputSchema } from "../schemas/address.validator";

export interface Address {
  id: string;
  user_id: string;
  receiver_name: string;
  phone: string;
  region: string;
  province: string;
  city: string;
  barangay: string;
  postal_code: string;
  street_address: string;
  is_default: boolean;
  updated_at: string;
  created_at: string;
}

export type AddAddressInputs = z.infer<typeof AddressInputSchema>;

export interface UpdateAddressInputs extends AddAddressInputs {}
