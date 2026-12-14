import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  chatScheduleMessageErrorEnumSchema,
  type ChatScheduleMessageErrorEnum,
} from "./chat-schedule-message-error-enum.js";

/** Schema for error response chat.scheduleMessage method */
export type ChatScheduleMessageerrorschema1Error = {
  /** Note: PHP callstack is only visible in dev/qa */
  callstack?: string;
  error: ChatScheduleMessageErrorEnum;
  /** @default "False" */
  ok?: "False";
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const chatScheduleMessageerrorschema1ErrorSchema: Schema<ChatScheduleMessageerrorschema1Error> =
  s.object<ChatScheduleMessageerrorschema1Error>(
    {
      callstack: s.optional(s.string()),
      error: chatScheduleMessageErrorEnumSchema,
      ok: s.defaulted(s.literal("False"), "False"),
    },
    { additionalProperties: s.json() },
  );
