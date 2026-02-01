import type { FastifyPluginAsync } from "fastify";

export const rootRoutes: FastifyPluginAsync = async (app) => {
  app.get(
    "/",
    {
      schema: {
        tags: ["meta"],
        summary: "Root endpoint",
        response: {
          200: { $ref: "HelloResponse#" }
        }
      }
    },
    async () => ({ hello: "world" })
  );
};
