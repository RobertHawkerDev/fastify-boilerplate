import { buildApp } from "./app.js";
import { config } from "./config.js";

const app = buildApp();

const closeApp = async () => {
  app.log.info("Shutting down...");
  await app.close();
  process.exit(0);
};

process.on("SIGINT", closeApp);
process.on("SIGTERM", closeApp);

const start = async () => {
  try {
    await app.listen({ port: config.PORT, host: config.HOST });
  } catch (err) {
    app.log.error(err);
    process.exit(1);
  }
};

start();
