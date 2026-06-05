import { create } from "zustand";
import type { AuthState } from "../types/auth.type";
import * as authService from "../services/auth.service";
import { toast } from "react-toastify";

const useAuthStore = create<AuthState>((set, get) => ({
  user: null,

  checkingAuth: false,
  loading: false,

  checkAuth: async () => {},

  register: async () => {},

  login: async (inputs) => {
    set({ loading: true });
    try {
      const user = await authService.login(inputs);

      set({ user });
      toast.success("Login successful");
    } catch (error: any) {
      const message =
        error.response.data.message ||
        "Something went wrong while logging you in. Please try again.";

      toast.error(message);
      console.error("login error", error);
    } finally {
      set({ loading: false });
    }
  },

  logout: async () => {},

  refreshAccess: async () => {},
}));

export default useAuthStore;
