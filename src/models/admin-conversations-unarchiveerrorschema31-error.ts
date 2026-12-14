import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  adminConversationsUnarchiveErrorEnumSchema,
  type AdminConversationsUnarchiveErrorEnum,
} from "./admin-conversations-unarchive-error-enum.js";

/** Schema for error response from admin.conversations.unarchive */
export type AdminConversationsUnarchiveerrorschema31Error = {
  error: AdminConversationsUnarchiveErrorEnum;
  /** @default "False" */
  ok?: "False";
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const adminConversationsUnarchiveerrorschema31ErrorSchema: Schema<AdminConversationsUnarchiveerrorschema31Error> =
  s.object<AdminConversationsUnarchiveerrorschema31Error>(
    {
      error: adminConversationsUnarchiveErrorEnumSchema,
      ok: s.defaulted(s.literal("False"), "False"),
    },
    { additionalProperties: s.json() },
  );
