import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  teamAccessLogsErrorEnumSchema,
  type TeamAccessLogsErrorEnum,
} from "./team-access-logs-error-enum.js";

/** Schema for error response from team.accessLogs method */
export type TeamAccessLogserrorschema1Error = {
  /** Note: PHP callstack is only visible in dev/qa */
  callstack?: string;
  error: TeamAccessLogsErrorEnum;
  /** @default "False" */
  ok?: "False";
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const teamAccessLogserrorschema1ErrorSchema: Schema<TeamAccessLogserrorschema1Error> =
  s.object<TeamAccessLogserrorschema1Error>(
    {
      callstack: s.optional(s.string()),
      error: teamAccessLogsErrorEnumSchema,
      ok: s.defaulted(s.literal("False"), "False"),
    },
    { additionalProperties: s.json() },
  );
