import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  adminConversationsDeleteErrorEnumSchema,
  type AdminConversationsDeleteErrorEnum,
} from "./admin-conversations-delete-error-enum.js";

/** Schema for error response from admin.conversations.delete */
export type AdminConversationsDeleteerrorschema1Error = {
  error: AdminConversationsDeleteErrorEnum;
  /** @default "False" */
  ok?: "False";
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const adminConversationsDeleteerrorschema1ErrorSchema: Schema<AdminConversationsDeleteerrorschema1Error> =
  s.object<AdminConversationsDeleteerrorschema1Error>(
    {
      error: adminConversationsDeleteErrorEnumSchema,
      ok: s.defaulted(s.literal("False"), "False"),
    },
    { additionalProperties: s.json() },
  );
