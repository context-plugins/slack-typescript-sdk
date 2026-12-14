import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  chatDeleteScheduledMessageErrorEnumSchema,
  type ChatDeleteScheduledMessageErrorEnum,
} from "./chat-delete-scheduled-message-error-enum.js";

/** Schema for error response from chat.deleteScheduledMessage method */
export type ChatDeleteScheduledMessageerrorschema1 = {
  /** Note: PHP callstack is only visible in dev/qa */
  callstack?: string;
  error: ChatDeleteScheduledMessageErrorEnum;
  /** @default "False" */
  ok?: "False";
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const chatDeleteScheduledMessageerrorschema1Schema: Schema<ChatDeleteScheduledMessageerrorschema1> =
  s.object<ChatDeleteScheduledMessageerrorschema1>(
    {
      callstack: s.optional(s.string()),
      error: chatDeleteScheduledMessageErrorEnumSchema,
      ok: s.defaulted(s.literal("False"), "False"),
    },
    { additionalProperties: s.json() },
  );
