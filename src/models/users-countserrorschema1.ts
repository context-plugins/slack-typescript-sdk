import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

/** Schema for error response users.getPresence method */
export type UsersCountserrorschema1 = {
  error: string;
  /** @default "False" */
  ok?: "False";
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, Record<string, unknown>>;
};

export const usersCountserrorschema1Schema: Schema<UsersCountserrorschema1> =
  s.object<UsersCountserrorschema1>(
    {
      error: s.string(),
      ok: s.defaulted(s.literal("False"), "False"),
    },
    { additionalProperties: s.record(s.string(), s.unknown()) },
  );
