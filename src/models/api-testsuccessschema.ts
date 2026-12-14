import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

/** Schema for successful response api.test method */
export type ApiTestsuccessschema = {
  /** @default "True" */
  ok?: "True";
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, Record<string, unknown>>;
};

export const apiTestsuccessschemaSchema: Schema<ApiTestsuccessschema> = s.object<ApiTestsuccessschema>(
  {
    ok: s.defaulted(s.literal("True"), "True"),
  },
  { additionalProperties: s.record(s.string(), s.unknown()) },
);
