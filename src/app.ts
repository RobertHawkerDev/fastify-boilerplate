import type { TypeBoxTypeProvider } from "@fastify/type-provider-typebox";
import type { FastifyError } from "fastify";
import Fastify from "fastify";
import { config } from "./config.js";
import { registerPlugins } from "./plugins/index.js";
import { registerRoutes } from "./routes/index.js";
import { HealthResponseSchema, HelloResponseSchema } from "./schemas/index.js";

export function buildApp() {
const app = Fastify({
    trustProxy: true,
    logger:
      config.NODE_ENV === "production"
        ? { level: config.LOG_LEVEL }
        : {
            level: config.LOG_LEVEL,
            transport: {
              target: "pino-pretty",
              options: {
                colorize: true,
                translateTime: "HH:MM:ss",
                ignore: "pid,hostname",
                errorLikeObjectKeys: ["err", "error"]
              } 
            }
          }
  }).withTypeProvider<TypeBoxTypeProvider>();

  app.addSchema(HelloResponseSchema);
  app.addSchema(HealthResponseSchema);

  app.setErrorHandler((err: FastifyError, _req, reply) => {
    app.log.error(err);

    const statusCode = err.statusCode ?? 500;
    const message = config.NODE_ENV === "production" ? "Something went wrong" : err.message;

    reply.status(statusCode).send({
      error: statusCode >= 500 ? "Internal Server Error" : "Request Error",
      message,
    });
  });

  registerPlugins(app);
  registerRoutes(app);

  return app;
}
