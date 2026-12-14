import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { botsInfoErrorEnumSchema, type BotsInfoErrorEnum } from "./bots-info-error-enum.js";

/** Schema for error response from bots.info method */
export type BotsInfoerrorschema1 = {
  /** Note: PHP callstack is only visible in dev/qa */
  callstack?: string;
  error: BotsInfoErrorEnum;
  /** @default "False" */
  ok?: "False";
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const botsInfoerrorschema1Schema: Schema<BotsInfoerrorschema1> = s.object<BotsInfoerrorschema1>(
  {
    callstack: s.optional(s.string()),
    error: botsInfoErrorEnumSchema,
    ok: s.defaulted(s.literal("False"), "False"),
  },
  { additionalProperties: s.json() },
);
