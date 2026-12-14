import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { usersInfoErrorEnumSchema, type UsersInfoErrorEnum } from "./users-info-error-enum.js";

/** Schema for error response from users.info method */
export type UsersInfoerrorschema1Error = {
  callstack?: string;
  error: UsersInfoErrorEnum;
  /** @default "False" */
  ok?: "False";
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const usersInfoerrorschema1ErrorSchema: Schema<UsersInfoerrorschema1Error> =
  s.object<UsersInfoerrorschema1Error>(
    {
      callstack: s.optional(s.string()),
      error: usersInfoErrorEnumSchema,
      ok: s.defaulted(s.literal("False"), "False"),
    },
    { additionalProperties: s.json() },
  );
