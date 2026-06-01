export interface User {
  id: string;
  fname: string;
  lname: string;
  email: string;
  avatar_url: string | null;
  avatar_path: string | null;
  role: string;
  phone: string;
  updated_at: string;
  created_at: string;
}

export interface LoginInputs {
  email: string;
  password: string;
}

export interface ResgisterInputs extends LoginInputs {
  fname: string;
  lname: string;
  confirm_password: string;
}
