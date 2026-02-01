import type { FastifyPluginAsync } from "fastify";

export const authRoutes: FastifyPluginAsync = async (app) => {
  app.get(
    "/login",
    { config: { rateLimit: { max: 10, timeWindow: "1 minute" } } },
    async () => {
      return { ok: true };
    },
  );
};
