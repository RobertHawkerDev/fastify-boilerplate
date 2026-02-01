import compress from "@fastify/compress";
import type { FastifyPluginAsync } from "fastify";
import fp from "fastify-plugin";

const compressPluginImpl: FastifyPluginAsync = async (app) => {
  await app.register(compress, {
    global: true,

    // Prefer Brotli when available (best compression)
    encodings: ["br", "gzip"],

    // Only compress responses larger than this (in bytes)
    threshold: 1024,
  });
};

export const compressPlugin = fp(compressPluginImpl, {
  name: "compressPlugin",
});
