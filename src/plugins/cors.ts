import cors from "@fastify/cors";
import type { FastifyPluginAsync } from "fastify";
import fp from "fastify-plugin";

const corsPluginImpl: FastifyPluginAsync = async (app) => {
  await app.register(cors, { origin: true });
};

export const corsPlugin = fp(corsPluginImpl, {
  name: "corsPlugin",
});
