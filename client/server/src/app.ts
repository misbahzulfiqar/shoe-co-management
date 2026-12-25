import cors from "cors";
import express from "express";
import helmet from "helmet";
import morgan from "morgan";
import path from "path";
import { env } from "./config/env";
import { errorHandler } from "./middleware/errorHandler";
import routes from "./routes";

export function createApp() {
  const app = express();

  app.use(helmet());
  const allowedOrigins = env.clientOrigin.split(",").map((value) => value.trim());
  app.use(
    cors({
      origin(origin, callback) {
        if (!origin || allowedOrigins.includes(origin)) {
          callback(null, true);
          return;
        }
        if (process.env.VERCEL_URL && origin.endsWith(".vercel.app")) {
          callback(null, true);
          return;
        }
        callback(null, allowedOrigins[0] ?? true);
      },
      credentials: true,
    })
  );
  app.use(morgan(env.nodeEnv === "production" ? "combined" : "dev"));
  app.use(express.json({ limit: "10mb" }));
  app.use(express.urlencoded({ extended: true }));
  app.use("/uploads", express.static(path.resolve(env.uploadDir)));

  app.use("/api", routes);
  app.use(errorHandler);

  return app;
}
