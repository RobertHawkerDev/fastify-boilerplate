import swagger from "@fastify/swagger";
import swaggerUI from "@fastify/swagger-ui";
import type { FastifyPluginAsync } from "fastify";
import fp from "fastify-plugin";
import { config } from "../config.js";

const swaggerPluginImpl: FastifyPluginAsync = async (app) => {
  if (config.NODE_ENV === "production") return;

  await app.register(swagger, {
    openapi: {
      info: {
        title: "Referral Project API",
        description: "API documentation",
        version: "0.1.0",
      },
      tags: [{ name: "meta", description: "Health & basic endpoints" }],
    },
  });

  await app.register(swaggerUI, {
    routePrefix: "/docs",
  }); 

  app.log.info("Swagger UI available at /docs");
};

export const swaggerPlugin = fp(swaggerPluginImpl, { name: "swaggerPlugin" });
