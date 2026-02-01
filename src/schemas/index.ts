import { Type } from "@sinclair/typebox";

export const HelloResponseSchema = Type.Object(
  { hello: Type.String() },
  { $id: "HelloResponse" }
);

export const HealthResponseSchema = Type.Object(
  { ok: Type.Boolean(), env: Type.String() },
  { $id: "HealthResponse" }
);