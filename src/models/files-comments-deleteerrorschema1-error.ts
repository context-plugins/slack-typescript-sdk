import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  filesCommentsDeleteErrorEnumSchema,
  type FilesCommentsDeleteErrorEnum,
} from "./files-comments-delete-error-enum.js";

/** Schema for error response files.comments.delete method */
export type FilesCommentsDeleteerrorschema1Error = {
  /** Note: PHP callstack is only visible in dev/qa */
  callstack?: string;
  error: FilesCommentsDeleteErrorEnum;
  /** @default "False" */
  ok?: "False";
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const filesCommentsDeleteerrorschema1ErrorSchema: Schema<FilesCommentsDeleteerrorschema1Error> =
  s.object<FilesCommentsDeleteerrorschema1Error>(
    {
      callstack: s.optional(s.string()),
      error: filesCommentsDeleteErrorEnumSchema,
      ok: s.defaulted(s.literal("False"), "False"),
    },
    { additionalProperties: s.json() },
  );
