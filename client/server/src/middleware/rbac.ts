import { NextFunction, Request, Response } from "express";
import { ApiError } from "../utils/ApiError";

export function requirePermission(permission: string) {
  return (req: Request, _res: Response, next: NextFunction) => {
    if (!req.user) {
      return next(new ApiError(401, "Authentication required"));
    }

    if (req.user.role === "admin" || req.user.permissions.includes(permission)) {
      return next();
    }

    next(new ApiError(403, "You do not have permission for this action"));
  };
}
