import "dotenv/config";
import { z } from "zod";

// You can expand this over time as you add DB URLs, API keys, etc.
const configSchema = z.object({
  NODE_ENV: z
    .enum(["development", "test", "production"])
    .default("development"),

  HOST: z.string().default("127.0.0.1"),

  // Environment variables come in as strings, so we coerce to number
  PORT: z.coerce.number().int().min(1).max(65535).default(3000),

  // Common Pino/Fastify log levels
  LOG_LEVEL: z
    .enum(["fatal", "error", "warn", "info", "debug", "trace", "silent"])
    .default("info"),
});

// Parse + validate once, at startup
const parsed = configSchema.safeParse(process.env);

if (!parsed.success) {
  // Nice readable output
  // (zod formats issues better than a generic “invalid config” error)
  console.error("❌ Invalid environment variables:");
  console.error(parsed.error.flatten().fieldErrors);
  process.exit(1);
}

// This is now fully typed (autocomplete everywhere)
export const config = parsed.data;
