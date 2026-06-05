import type { User } from "@web-shoes-e-comm/shared";

export interface AuthState {
  user: User | null;

  checkingAuth: boolean;
  loading: boolean;

  checkAuth: () => Promise<void>;
  register: () => Promise<void>;
  login: () => Promise<void>;
  logout: () => Promise<void>;
  refreshAccess: () => Promise<void>;
}
