import { Router } from "express";
import { createModuleController } from "../controllers/createModuleController";

export function createCrudRouter(moduleName: string) {
  const router = Router();
  const controller = createModuleController(moduleName);

  router.get("/", controller.list);
  router.get("/:id", controller.getById);
  router.post("/", controller.create);
  router.put("/:id", controller.update);
  router.delete("/:id", controller.remove);

  return router;
}
