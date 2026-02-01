import type { FastifyInstance } from "fastify";
import { healthRoutes } from "./health.js";
import { rootRoutes } from "./root.js";

export function registerRoutes(app: FastifyInstance) {
  app.register(rootRoutes);
  app.register(healthRoutes, { prefix: "/health" });
}
