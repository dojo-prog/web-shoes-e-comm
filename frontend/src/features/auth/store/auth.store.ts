import { create } from "zustand";
import type { AuthState } from "../types/auth.type";
import * as authService from "../services/auth.service";
import { toast } from "react-toastify";
import getErrorMessage from "../../../utils/error-handler";

const useAuthStore = create<AuthState>((set, get) => ({
  user: null,

  checkingAuth: true,
  loading: false,

  checkAuth: async () => {
    set({ checkingAuth: true });
    try {
      const user = await authService.checkAuth();

      set({ user });
    } catch (error) {
      const message = getErrorMessage(error);

      console.log("checkAuth error", { error, message });
    } finally {
      set({ checkingAuth: false });
    }
  },

  register: async () => {},

  login: async (inputs) => {
    set({ loading: true });
    try {
      const user = await authService.login(inputs);

      set({ user });
      toast.success("Login successful");
    } catch (error: any) {
      const message = getErrorMessage(error);

      toast.error(message);
      console.error("login error", error);
    } finally {
      set({ loading: false });
    }
  },

  logout: async () => {
    try {
      await authService.logout();

      toast.success("Logout successful");
      set({ user: null });
    } catch (error) {
      const message = getErrorMessage(error);

      toast.error(message);
      console.error("logout error:", { error, message });
    }
  },

  refreshAccess: async () => {
    try {
      await authService.refreshAccess();
      get().checkAuth();
    } catch (error) {
      const message = getErrorMessage(error);

      console.error("refreshAccess error:", { error, message });
    }
  },
}));

export default useAuthStore;
