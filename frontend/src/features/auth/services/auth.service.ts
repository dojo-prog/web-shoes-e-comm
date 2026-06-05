import type { LoginInputs, User } from "@web-shoes-e-comm/shared";
import axios from "../../../lib/axios";

export const checkAuth = async (): Promise<User> => {
  const res = await axios.get("/auth/me");

  return res.data.user;
};

export const register = async () => {};

export const login = async (inputs: LoginInputs): Promise<User> => {
  const res = await axios.post("/auth/login", inputs);

  return res.data.user;
};

export const logout = async (): Promise<void> => {
  await axios.post("auth/logout");
};

export const refreshAccess = async (): Promise<void> => {
  await axios.post("auth/refresh");
};
