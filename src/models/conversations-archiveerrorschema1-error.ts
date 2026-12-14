import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  conversationsArchiveErrorEnumSchema,
  type ConversationsArchiveErrorEnum,
} from "./conversations-archive-error-enum.js";

/** Schema for error response from conversations.archive method */
export type ConversationsArchiveerrorschema1Error = {
  /** Note: PHP callstack is only visible in dev/qa */
  callstack?: string;
  error: ConversationsArchiveErrorEnum;
  needed?: string;
  /** @default "False" */
  ok?: "False";
  provided?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const conversationsArchiveerrorschema1ErrorSchema: Schema<ConversationsArchiveerrorschema1Error> =
  s.object<ConversationsArchiveerrorschema1Error>(
    {
      callstack: s.optional(s.string()),
      error: conversationsArchiveErrorEnumSchema,
      needed: s.optional(s.string()),
      ok: s.defaulted(s.literal("False"), "False"),
      provided: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
