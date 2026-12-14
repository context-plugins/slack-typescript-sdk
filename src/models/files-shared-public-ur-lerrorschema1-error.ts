import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  filesSharedPublicUrlErrorEnumSchema,
  type FilesSharedPublicUrlErrorEnum,
} from "./files-shared-public-url-error-enum.js";

/** Schema for error response from files.sharedPublicURL method */
export type FilesSharedPublicUrLerrorschema1Error = {
  /** Note: PHP callstack is only visible in dev/qa */
  callstack?: string;
  error: FilesSharedPublicUrlErrorEnum;
  /** @default "False" */
  ok?: "False";
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const filesSharedPublicUrLerrorschema1ErrorSchema: Schema<FilesSharedPublicUrLerrorschema1Error> =
  s.object<FilesSharedPublicUrLerrorschema1Error>(
    {
      callstack: s.optional(s.string()),
      error: filesSharedPublicUrlErrorEnumSchema,
      ok: s.defaulted(s.literal("False"), "False"),
    },
    { additionalProperties: s.json() },
  );
