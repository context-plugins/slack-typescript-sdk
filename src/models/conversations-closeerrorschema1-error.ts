import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  conversationsCloseErrorEnumSchema,
  type ConversationsCloseErrorEnum,
} from "./conversations-close-error-enum.js";

/** Schema for error response from conversations.close method */
export type ConversationsCloseerrorschema1Error = {
  /** Note: PHP callstack is only visible in dev/qa */
  callstack?: string;
  error: ConversationsCloseErrorEnum;
  needed?: string;
  /** @default "False" */
  ok?: "False";
  provided?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const conversationsCloseerrorschema1ErrorSchema: Schema<ConversationsCloseerrorschema1Error> =
  s.object<ConversationsCloseerrorschema1Error>(
    {
      callstack: s.optional(s.string()),
      error: conversationsCloseErrorEnumSchema,
      needed: s.optional(s.string()),
      ok: s.defaulted(s.literal("False"), "False"),
      provided: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
