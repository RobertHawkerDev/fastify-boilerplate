import helmet from "@fastify/helmet";
import type { FastifyPluginAsync } from "fastify";
import fp from "fastify-plugin";

const helmetPluginImpl: FastifyPluginAsync = async (app) => {
  await app.register(helmet, {
    contentSecurityPolicy: false,
    hsts: process.env.NODE_ENV === "production",
  });
};

export const helmetPlugin = fp(helmetPluginImpl, {
  name: "helmetPlugin",
});
