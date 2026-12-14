import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  conversationsKickErrorEnumSchema,
  type ConversationsKickErrorEnum,
} from "./conversations-kick-error-enum.js";

/** Schema for error response conversations.kick method */
export type ConversationsKickerrorschema1Error = {
  /** Note: PHP callstack is only visible in dev/qa */
  callstack?: string;
  error: ConversationsKickErrorEnum;
  needed?: string;
  /** @default "False" */
  ok?: "False";
  provided?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const conversationsKickerrorschema1ErrorSchema: Schema<ConversationsKickerrorschema1Error> =
  s.object<ConversationsKickerrorschema1Error>(
    {
      callstack: s.optional(s.string()),
      error: conversationsKickErrorEnumSchema,
      needed: s.optional(s.string()),
      ok: s.defaulted(s.literal("False"), "False"),
      provided: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
