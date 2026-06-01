import { User } from "@web-shoes-e-comm/shared";

declare global {
  namespace Express {
    interface Request {
      user?: User;
    }
  }
}
