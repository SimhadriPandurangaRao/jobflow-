import type { User } from "@jobflow/database";

export interface AuthContext {
  clerkId: string;
  userId: string;
  email: string;
  role: User["role"];
}

declare global {
  namespace Express {
    interface Request {
      auth?: AuthContext;
      currentUser?: User;
    }
  }
}
