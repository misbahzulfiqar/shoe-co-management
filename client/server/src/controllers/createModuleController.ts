import { Request, Response } from "express";

export function createModuleController(moduleName: string) {
  const pending = (action: string) => (_req: Request, res: Response) => {
    res.status(501).json({
      success: false,
      message: `${moduleName}.${action} is scaffolded and not implemented yet`,
    });
  };

  return {
    list: pending("list"),
    getById: pending("getById"),
    create: pending("create"),
    update: pending("update"),
    remove: pending("remove"),
  };
}
