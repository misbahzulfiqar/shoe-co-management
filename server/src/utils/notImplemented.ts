import { Request, Response } from "express";

export function notImplemented(moduleName: string) {
  return (_req: Request, res: Response) => {
    res.status(501).json({
      success: false,
      message: `${moduleName} is scaffolded and not implemented yet`,
    });
  };
}
