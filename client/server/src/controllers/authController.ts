import { Request, Response } from "express";

export function login(_req: Request, res: Response) {
  res.status(501).json({
    success: false,
    message: "auth.login is scaffolded and not implemented yet",
  });
}

export function me(_req: Request, res: Response) {
  res.status(501).json({
    success: false,
    message: "auth.me is scaffolded and not implemented yet",
  });
}
