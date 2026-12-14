import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { dndEndDndErrorEnumSchema, type DndEndDndErrorEnum } from "./dnd-end-dnd-error-enum.js";

/** Schema for error response from dnd.endDnd method */
export type DndEndDnderrorschema1Error = {
  /** Note: PHP callstack is only visible in dev/qa */
  callstack?: string;
  error: DndEndDndErrorEnum;
  /** @default "False" */
  ok?: "False";
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dndEndDnderrorschema1ErrorSchema: Schema<DndEndDnderrorschema1Error> =
  s.object<DndEndDnderrorschema1Error>(
    {
      callstack: s.optional(s.string()),
      error: dndEndDndErrorEnumSchema,
      ok: s.defaulted(s.literal("False"), "False"),
    },
    { additionalProperties: s.json() },
  );
