import { Request, Response } from "express";
import mongoose from "mongoose";

export function healthCheck(_req: Request, res: Response) {
  res.json({
    success: true,
    service: "shoe-co-api",
    db: mongoose.connection.readyState === 1 ? "connected" : "disconnected",
  });
}
