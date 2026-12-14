import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  conversationsUnarchiveErrorEnumSchema,
  type ConversationsUnarchiveErrorEnum,
} from "./conversations-unarchive-error-enum.js";

/** Schema for error response from conversations.unarchive method */
export type ConversationsUnarchiveerrorschema1Error = {
  /** Note: PHP callstack is only visible in dev/qa */
  callstack?: string;
  error: ConversationsUnarchiveErrorEnum;
  needed?: string;
  /** @default "False" */
  ok?: "False";
  provided?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const conversationsUnarchiveerrorschema1ErrorSchema: Schema<ConversationsUnarchiveerrorschema1Error> =
  s.object<ConversationsUnarchiveerrorschema1Error>(
    {
      callstack: s.optional(s.string()),
      error: conversationsUnarchiveErrorEnumSchema,
      needed: s.optional(s.string()),
      ok: s.defaulted(s.literal("False"), "False"),
      provided: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
