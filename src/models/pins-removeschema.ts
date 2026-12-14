import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Schema for successful response from pins.remove method */
export type PinsRemoveschema = {
  /** @default "True" */
  ok?: "True";
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const pinsRemoveschemaSchema: Schema<PinsRemoveschema> = s.object<PinsRemoveschema>(
  {
    ok: s.defaulted(s.literal("True"), "True"),
  },
  { additionalProperties: s.json() },
);
