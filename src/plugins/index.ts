import type { FastifyInstance } from "fastify";
import { compressPlugin } from "./compress.js";
import { corsPlugin } from "./cors.js";
import { helmetPlugin } from "./helmet.js";
import { rateLimitPlugin } from "./rate-limit.js";
import { swaggerPlugin } from "./swagger.js";

export function registerPlugins(app: FastifyInstance) {
  app.register(rateLimitPlugin);
  app.register(helmetPlugin);
  app.register(corsPlugin);
  app.register(compressPlugin);
  app.register(swaggerPlugin);
}
