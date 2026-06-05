import type {
  LoginInputs,
  RegisterInputs,
  User,
} from "@web-shoes-e-comm/shared";

export interface AuthState {
  user: User | null;

  checkingAuth: boolean;
  loading: boolean;

  checkAuth: () => Promise<void>;
  register: (inputs: RegisterInputs) => Promise<void>;
  login: (inputs: LoginInputs) => Promise<void>;
  logout: () => Promise<void>;
  refreshAccess: () => Promise<void>;
}
