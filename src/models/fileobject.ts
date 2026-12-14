import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { reactionobjectInternalSchema, reactionobjectSchema, type Reactionobject } from "./reactionobject.js";
import { sharesSchema, type Shares } from "./shares.js";

export type Fileobject = {
  channels?: string[];
  commentsCount?: number;
  created?: number;
  dateDelete?: number;
  displayAsBot?: boolean;
  editable?: boolean;
  editor?: string;
  externalId?: string;
  externalType?: string;
  externalUrl?: string;
  filetype?: string;
  groups?: string[];
  hasRichPreview?: boolean;
  id?: string;
  imageExifRotation?: number;
  ims?: string[];
  isExternal?: boolean;
  isPublic?: boolean;
  isStarred?: boolean;
  isTombstoned?: boolean;
  lastEditor?: string;
  mimetype?: string;
  mode?: string;
  name?: string;
  nonOwnerEditable?: boolean;
  numStars?: number;
  originalH?: number;
  originalW?: number;
  permalink?: string;
  permalinkPublic?: string;
  pinnedInfo?: Record<string, unknown>;
  pinnedTo?: string[];
  prettyType?: string;
  preview?: string;
  publicUrlShared?: boolean;
  reactions?: Reactionobject[];
  shares?: Shares;
  size?: number;
  sourceTeam?: string;
  state?: string;
  thumb1024?: string;
  thumb1024H?: number;
  thumb1024W?: number;
  thumb160?: string;
  thumb360?: string;
  thumb360H?: number;
  thumb360W?: number;
  thumb480?: string;
  thumb480H?: number;
  thumb480W?: number;
  thumb64?: string;
  thumb720?: string;
  thumb720H?: number;
  thumb720W?: number;
  thumb80?: string;
  thumb800?: string;
  thumb800H?: number;
  thumb800W?: number;
  thumb960?: string;
  thumb960H?: number;
  thumb960W?: number;
  thumbTiny?: string;
  timestamp?: number;
  title?: string;
  updated?: number;
  urlPrivate?: string;
  urlPrivateDownload?: string;
  user?: string;
  userTeam?: string;
  username?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const fileobjectProperties: s.Shape<Fileobject> = {
  channels: s.optional(s.array(s.string())),
  commentsCount: s.optional(s.int()),
  created: s.optional(s.int()),
  dateDelete: s.optional(s.int()),
  displayAsBot: s.optional(s.boolean()),
  editable: s.optional(s.boolean()),
  editor: s.optional(s.string()),
  externalId: s.optional(s.string()),
  externalType: s.optional(s.string()),
  externalUrl: s.optional(s.string()),
  filetype: s.optional(s.string()),
  groups: s.optional(s.array(s.string())),
  hasRichPreview: s.optional(s.boolean()),
  id: s.optional(s.string()),
  imageExifRotation: s.optional(s.int()),
  ims: s.optional(s.array(s.string())),
  isExternal: s.optional(s.boolean()),
  isPublic: s.optional(s.boolean()),
  isStarred: s.optional(s.boolean()),
  isTombstoned: s.optional(s.boolean()),
  lastEditor: s.optional(s.string()),
  mimetype: s.optional(s.string()),
  mode: s.optional(s.string()),
  name: s.optional(s.string()),
  nonOwnerEditable: s.optional(s.boolean()),
  numStars: s.optional(s.int()),
  originalH: s.optional(s.int()),
  originalW: s.optional(s.int()),
  permalink: s.optional(s.string()),
  permalinkPublic: s.optional(s.string()),
  pinnedInfo: s.optional(s.record(s.string(), s.unknown())),
  pinnedTo: s.optional(s.array(s.string())),
  prettyType: s.optional(s.string()),
  preview: s.optional(s.string()),
  publicUrlShared: s.optional(s.boolean()),
  reactions: s.optional(s.array(s.lazy(() => reactionobjectInternalSchema))),
  shares: s.optional(s.lazy(() => sharesSchema)),
  size: s.optional(s.int()),
  sourceTeam: s.optional(s.string()),
  state: s.optional(s.string()),
  thumb1024: s.optional(s.string()),
  thumb1024H: s.optional(s.int()),
  thumb1024W: s.optional(s.int()),
  thumb160: s.optional(s.string()),
  thumb360: s.optional(s.string()),
  thumb360H: s.optional(s.int()),
  thumb360W: s.optional(s.int()),
  thumb480: s.optional(s.string()),
  thumb480H: s.optional(s.int()),
  thumb480W: s.optional(s.int()),
  thumb64: s.optional(s.string()),
  thumb720: s.optional(s.string()),
  thumb720H: s.optional(s.int()),
  thumb720W: s.optional(s.int()),
  thumb80: s.optional(s.string()),
  thumb800: s.optional(s.string()),
  thumb800H: s.optional(s.int()),
  thumb800W: s.optional(s.int()),
  thumb960: s.optional(s.string()),
  thumb960H: s.optional(s.int()),
  thumb960W: s.optional(s.int()),
  thumbTiny: s.optional(s.string()),
  timestamp: s.optional(s.int()),
  title: s.optional(s.string()),
  updated: s.optional(s.int()),
  urlPrivate: s.optional(s.string()),
  urlPrivateDownload: s.optional(s.string()),
  user: s.optional(s.string()),
  userTeam: s.optional(s.string()),
  username: s.optional(s.string()),
  _keysMap: {
    commentsCount: "comments_count",
    dateDelete: "date_delete",
    displayAsBot: "display_as_bot",
    externalId: "external_id",
    externalType: "external_type",
    externalUrl: "external_url",
    hasRichPreview: "has_rich_preview",
    imageExifRotation: "image_exif_rotation",
    isExternal: "is_external",
    isPublic: "is_public",
    isStarred: "is_starred",
    isTombstoned: "is_tombstoned",
    lastEditor: "last_editor",
    nonOwnerEditable: "non_owner_editable",
    numStars: "num_stars",
    originalH: "original_h",
    originalW: "original_w",
    permalinkPublic: "permalink_public",
    pinnedInfo: "pinned_info",
    pinnedTo: "pinned_to",
    prettyType: "pretty_type",
    publicUrlShared: "public_url_shared",
    sourceTeam: "source_team",
    thumb1024: "thumb_1024",
    thumb1024H: "thumb_1024_h",
    thumb1024W: "thumb_1024_w",
    thumb160: "thumb_160",
    thumb360: "thumb_360",
    thumb360H: "thumb_360_h",
    thumb360W: "thumb_360_w",
    thumb480: "thumb_480",
    thumb480H: "thumb_480_h",
    thumb480W: "thumb_480_w",
    thumb64: "thumb_64",
    thumb720: "thumb_720",
    thumb720H: "thumb_720_h",
    thumb720W: "thumb_720_w",
    thumb80: "thumb_80",
    thumb800: "thumb_800",
    thumb800H: "thumb_800_h",
    thumb800W: "thumb_800_w",
    thumb960: "thumb_960",
    thumb960H: "thumb_960_h",
    thumb960W: "thumb_960_w",
    thumbTiny: "thumb_tiny",
    urlPrivate: "url_private",
    urlPrivateDownload: "url_private_download",
    userTeam: "user_team",
  },
};

export const fileobjectInternalSchema: Schema<Fileobject> = s.object<Fileobject>(fileobjectProperties, {
  additionalProperties: s.json(),
});

export const fileobjectSchema: Schema<Fileobject> = s.lazySchema(() =>
  s.object<Fileobject>(
    {
      ...fileobjectProperties,
      channels: s.optional(s.array(s.string().check(s.pattern("^[C][A-Z0-9]{2,}$"))).check(s.uniqueItems())),
      editor: s.optional(s.string().check(s.pattern("^[UW][A-Z0-9]{2,}$"))),
      externalUrl: s.optional(s.string().check(s.url())),
      groups: s.optional(s.array(s.string().check(s.pattern("^[G][A-Z0-9]{8,}$"))).check(s.uniqueItems())),
      id: s.optional(s.string().check(s.pattern("^[F][A-Z0-9]{8,}$"))),
      ims: s.optional(s.array(s.string().check(s.pattern("^[D][A-Z0-9]{8,}$"))).check(s.uniqueItems())),
      lastEditor: s.optional(s.string().check(s.pattern("^[UW][A-Z0-9]{2,}$"))),
      permalink: s.optional(s.string().check(s.url())),
      permalinkPublic: s.optional(s.string().check(s.url())),
      pinnedTo: s.optional(s.array(s.string().check(s.pattern("^[CGD][A-Z0-9]{8,}$")))),
      reactions: s.optional(s.array(s.lazy(() => reactionobjectSchema))),
      sourceTeam: s.optional(s.string().check(s.pattern("^[T][A-Z0-9]{2,}$"))),
      thumb1024: s.optional(s.string().check(s.url())),
      thumb160: s.optional(s.string().check(s.url())),
      thumb360: s.optional(s.string().check(s.url())),
      thumb480: s.optional(s.string().check(s.url())),
      thumb64: s.optional(s.string().check(s.url())),
      thumb720: s.optional(s.string().check(s.url())),
      thumb80: s.optional(s.string().check(s.url())),
      thumb800: s.optional(s.string().check(s.url())),
      thumb960: s.optional(s.string().check(s.url())),
      urlPrivate: s.optional(s.string().check(s.url())),
      urlPrivateDownload: s.optional(s.string().check(s.url())),
      userTeam: s.optional(s.string().check(s.pattern("^[T][A-Z0-9]{2,}$"))),
    },
    { additionalProperties: s.json() },
  ),
);
