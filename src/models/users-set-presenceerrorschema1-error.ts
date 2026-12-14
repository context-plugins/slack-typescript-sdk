import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  usersSetPresenceErrorEnumSchema,
  type UsersSetPresenceErrorEnum,
} from "./users-set-presence-error-enum.js";

/** Schema for error response from users.setPresence method */
export type UsersSetPresenceerrorschema1Error = {
  /** Note: PHP callstack is only visible in dev/qa */
  callstack?: string;
  error: UsersSetPresenceErrorEnum;
  /** @default "False" */
  ok?: "False";
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const usersSetPresenceerrorschema1ErrorSchema: Schema<UsersSetPresenceerrorschema1Error> =
  s.object<UsersSetPresenceerrorschema1Error>(
    {
      callstack: s.optional(s.string()),
      error: usersSetPresenceErrorEnumSchema,
      ok: s.defaulted(s.literal("False"), "False"),
    },
    { additionalProperties: s.json() },
  );
