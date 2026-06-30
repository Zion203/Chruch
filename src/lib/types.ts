// Core data types for the CSI St. John's parish noticeboard.
// The Post shape is the single source of truth shared by the store, the
// renderers and the admin form. See README for the persistence contract.

export type Lang = "en" | "ta";

export type ThemePref = "light" | "dark" | "system";
export type ResolvedTheme = "light" | "dark";

export type ContentType =
  | "update"
  | "verse"
  | "service"
  | "event"
  | "announcement"
  | "notification";

/** A bilingual string pair. Either half may be "" while drafting. */
export interface Bilingual {
  en: string;
  ta: string;
}

export interface Post {
  id: string;
  type: ContentType;
  /** For `verse`, `title` holds the verse text itself. */
  title: Bilingual;
  /** Longer copy; may be empty for verse/service. */
  body: Bilingual;
  /** Verse only: e.g. "1 Corinthians 13:4" / "1 கொரிந்தியர் 13:4". */
  reference: Bilingual;
  startDate: string | null; // "YYYY-MM-DD"
  endDate: string | null; // optional multi-day end
  startTime: string | null; // "HH:MM" 24h; service may store "06:30,08:30"
  endTime: string | null;
  location: Bilingual;
  mapUrl: string | null;
  /** Optional photo, stored as a downscaled data URL (see lib/image). */
  image: string | null;
  weekday: number | null; // service only: 0=Sun..6=Sat
  pinned: boolean;
  notify: boolean;
  createdAt: number;
  updatedAt: number;
}

export const CONTENT_TYPES: ContentType[] = [
  "update",
  "verse",
  "service",
  "event",
  "announcement",
  "notification",
];
