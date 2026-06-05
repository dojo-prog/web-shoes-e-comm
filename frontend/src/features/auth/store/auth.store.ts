import { create } from "zustand";
import type { AuthState } from "../types/auth.type";

const useAuthStore = create<AuthState>((set, get) => ({
  user: null,

  checkingAuth: false,
  loading: false,

  checkAuth: async () => {},
  register: async () => {},
  login: async () => {},
  logout: async () => {},
  refreshAccess: async () => {},
}));

export default useAuthStore;
