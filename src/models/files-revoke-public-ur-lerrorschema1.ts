import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  filesRevokePublicUrlErrorEnumSchema,
  type FilesRevokePublicUrlErrorEnum,
} from "./files-revoke-public-url-error-enum.js";

/** Schema for error response from files.revokePublicURL method */
export type FilesRevokePublicUrLerrorschema1 = {
  /** Note: PHP callstack is only visible in dev/qa */
  callstack?: string;
  error: FilesRevokePublicUrlErrorEnum;
  /** @default "False" */
  ok?: "False";
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const filesRevokePublicUrLerrorschema1Schema: Schema<FilesRevokePublicUrLerrorschema1> =
  s.object<FilesRevokePublicUrLerrorschema1>(
    {
      callstack: s.optional(s.string()),
      error: filesRevokePublicUrlErrorEnumSchema,
      ok: s.defaulted(s.literal("False"), "False"),
    },
    { additionalProperties: s.json() },
  );
