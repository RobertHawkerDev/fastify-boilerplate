import rateLimit from "@fastify/rate-limit";
import type { FastifyPluginAsync } from "fastify";
import fp from "fastify-plugin";
import { config } from "../config.js";

const isProd = config.NODE_ENV === "production";
const maxPerWindow = isProd ? 100 : 1000;
const timeWindow = "1 minute";

const rateLimitPluginImpl: FastifyPluginAsync = async (app) => {
  await app.register(rateLimit, {
    global: true,

    // Run as early as possible
    hook: "onRequest",

    max: maxPerWindow,
    timeWindow,

    addHeaders: {
      "x-ratelimit-limit": true,
      "x-ratelimit-remaining": true,
      "x-ratelimit-reset": true,
    },

    errorResponseBuilder: (_req, context) => ({
      statusCode: 429,
      error: "Too Many Requests",
      message: `Rate limit exceeded, retry in ${Math.ceil(context.ttl / 1000)}s`,
    }),
  });

  app.log.info(
    { max: maxPerWindow, window: timeWindow, env: config.NODE_ENV },
    "Rate limiting enabled",
  );
};

export const rateLimitPlugin = fp(rateLimitPluginImpl, {
  name: "rateLimitPlugin",
});
