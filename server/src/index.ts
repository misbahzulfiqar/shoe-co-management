import { createApp } from "./app";
import { connectDb } from "./config/db";
import { env } from "./config/env";
import { seedOriginalSales } from "./seed/seedOriginalSales";

async function bootstrap() {
  try {
    await connectDb();
    await seedOriginalSales();
  } catch (error) {
    console.warn("MongoDB connection failed. API will start, but data routes need a database.");
    console.warn(error);
  }

  const app = createApp();
  app.listen(env.port, () => {
    console.log(`Shoe Co API running on http://localhost:${env.port}`);
  });
}

bootstrap();
