import { createApp } from "./app";
import { connectDb } from "./config/db";
import { seedOriginalSales } from "./seed/seedOriginalSales";

export async function createReadyApp() {
  try {
    await connectDb();
    await seedOriginalSales();
  } catch (error) {
    console.warn("MongoDB connection failed. API will start, but data routes need a database.");
    console.warn(error);
  }

  return createApp();
}