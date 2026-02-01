import type { FastifyPluginAsync } from "fastify";
import { config } from "../config.js";

export const healthRoutes: FastifyPluginAsync = async (app) => {
  app.get(
    "/",
    {
      config: { rateLimit: false },
      schema: {
        tags: ["meta"],
        summary: "Health check",
        response: {
          200: { $ref: "HealthResponse#" }
        }
      }
    },
    async () => ({ ok: true, env: config.NODE_ENV })
  );
};
