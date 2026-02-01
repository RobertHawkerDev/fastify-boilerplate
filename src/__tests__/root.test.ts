import type { FastifyInstance } from "fastify";
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { createTestApp } from "./helpers/test-app.js";

describe("GET /", () => {
  let app: FastifyInstance;
 
   beforeAll(async () => {
     app = await createTestApp();
   });
 
   afterAll(async () => {
     await app.close();
   });
 

  it("returns hello world JSON", async () => {
    const res = await app.inject({
      method: "GET",
      url: "/",
    });

    expect(res.statusCode).toBe(200);
    expect(res.headers["content-type"]).toContain("application/json");
    expect(res.json()).toEqual({ hello: "world" });
  });

  it("includes security headers from helmet", async () => {
    const res = await app.inject({ method: "GET", url: "/" });

    // A couple of easy “helmet is on” checks
    expect(res.headers["x-content-type-options"]).toBe("nosniff");
    expect(res.headers["x-frame-options"]).toBeDefined();
  });
});
