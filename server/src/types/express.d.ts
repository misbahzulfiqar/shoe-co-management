import { Types } from "mongoose";

declare global {
  namespace Express {
    interface Request {
      user?: {
        id: string;
        role: string;
        branchId?: string;
        permissions: string[];
      };
      branchId?: Types.ObjectId | string;
    }
  }
}

export {};
