import type { LoginInputs, User } from "@web-shoes-e-comm/shared";
import axios from "../../../lib/axios";

export const checkAuth = async () => {};

export const register = async () => {};

export const login = async (inputs: LoginInputs): Promise<User> => {
  const res = await axios.post("/auth/login", inputs);

  return res.data.user;
};

export const logout = async () => {};

export const refreshAccess = async () => {};
