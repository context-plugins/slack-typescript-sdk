import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { usersSetPhotoErrorEnumSchema, type UsersSetPhotoErrorEnum } from "./users-set-photo-error-enum.js";

/** Schema for error response from users.setPhoto method */
export type UsersSetPhotoerrorschema1Error = {
  /** Note: PHP callstack is only visible in dev/qa */
  callstack?: string;
  /** possibly DEV/QA only */
  debugStep?: string;
  /** possibly DEV/QA only */
  dims?: string;
  error: UsersSetPhotoErrorEnum;
  /** @default "False" */
  ok?: "False";
  /** possibly DEV/QA only */
  timeIdent?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const usersSetPhotoerrorschema1ErrorSchema: Schema<UsersSetPhotoerrorschema1Error> =
  s.object<UsersSetPhotoerrorschema1Error>(
    {
      callstack: s.optional(s.string()),
      debugStep: s.optional(s.string()),
      dims: s.optional(s.string()),
      error: usersSetPhotoErrorEnumSchema,
      ok: s.defaulted(s.literal("False"), "False"),
      timeIdent: s.optional(s.int()),
      _keysMap: {
        debugStep: "debug_step",
        timeIdent: "time_ident",
      },
    },
    { additionalProperties: s.json() },
  );
