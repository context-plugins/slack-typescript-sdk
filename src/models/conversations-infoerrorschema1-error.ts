import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  conversationsInfoErrorEnumSchema,
  type ConversationsInfoErrorEnum,
} from "./conversations-info-error-enum.js";

/** Schema for error response from conversations.info method */
export type ConversationsInfoerrorschema1Error = {
  /** Note: PHP callstack is only visible in dev/qa */
  callstack?: string;
  error: ConversationsInfoErrorEnum;
  needed?: string;
  /** @default "False" */
  ok?: "False";
  provided?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const conversationsInfoerrorschema1ErrorSchema: Schema<ConversationsInfoerrorschema1Error> =
  s.object<ConversationsInfoerrorschema1Error>(
    {
      callstack: s.optional(s.string()),
      error: conversationsInfoErrorEnumSchema,
      needed: s.optional(s.string()),
      ok: s.defaulted(s.literal("False"), "False"),
      provided: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
