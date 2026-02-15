import mongoose from "mongoose";
import { env } from "./env";
import logger from "../utils/logger";

export async function connectDB() {
  try {
    await mongoose.connect(env.MONGO_URI);
    logger.info("✅ MongoDB Connected");
  } catch (error) {
    logger.error("❌ MongoDB Connection Failed", error);
    process.exit(1);
  }
}

