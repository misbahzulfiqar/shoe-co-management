import type { VercelRequest, VercelResponse } from "@vercel/node";
import type { Express } from "express";
import { createReadyApp } from "../server/src/bootstrap";

let appPromise: Promise<Express> | undefined;

function getApp() {
  if (!appPromise) {
    appPromise = createReadyApp();
  }
  return appPromise;
}

export default async function handler(req: VercelRequest, res: VercelResponse) {
  const app = await getApp();
  return app(req, res);
}