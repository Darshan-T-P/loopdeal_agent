import app from "./app";
import { connectDB } from "./config/db";
import { env } from "./config/env";
import logger from "./utils/logger";

async function startServer() {
  await connectDB();

  app.listen(env.PORT, () => {
    logger.info(`🚀 Server running on http://localhost:${env.PORT}`);
    logger.info(`📄 Docs available at http://localhost:${env.PORT}/api/docs`);
  });
}

startServer();
