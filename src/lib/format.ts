// Date/time/relative-time formatting, locale-aware for en/ta. Calendar (.ics)
// helpers live here too so the detail view stays presentational.

import type { Lang, Post } from "./types";

const localeOf = (lang: Lang) => (lang === "ta" ? "ta-IN" : "en-IN");

/** "Sat · 4 Jul 2026" style date. */
export function formatDate(isoDate: string, lang: Lang): string {
  const d = parseISODate(isoDate);
  if (!d) return isoDate;
  return new Intl.DateTimeFormat(localeOf(lang), {
    weekday: "short",
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(d);
}

/** Compact date badge parts (e.g. { day: "4", month: "Jul" }). */
export function dateBadge(isoDate: string, lang: Lang): { day: string; month: string } | null {
  const d = parseISODate(isoDate);
  if (!d) return null;
  const day = new Intl.DateTimeFormat(localeOf(lang), { day: "numeric" }).format(d);
  const month = new Intl.DateTimeFormat(localeOf(lang), { month: "short" }).format(d);
  return { day, month };
}

/** "06:30" (24h) -> "6:30 AM". Handles comma lists ("06:30,08:30"). */
export function formatTime(time: string, lang: Lang): string {
  return time
    .split(",")
    .map((t) => formatOne(t.trim(), lang))
    .filter(Boolean)
    .join(" · ");
}

function formatOne(time: string, lang: Lang): string {
  const m = /^(\d{1,2}):(\d{2})$/.exec(time);
  if (!m) return time;
  const d = new Date();
  d.setHours(Number(m[1]), Number(m[2]), 0, 0);
  return new Intl.DateTimeFormat(localeOf(lang), {
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  }).format(d);
}

/** "2h", "Yesterday", "3 Jul" — short relative time for the feed. */
export function relativeTime(ts: number, lang: Lang): string {
  const now = Date.now();
  const diff = now - ts;
  const min = Math.round(diff / 60000);
  const hr = Math.round(diff / 3600000);
  const day = Math.round(diff / 86400000);
  const rtf = new Intl.RelativeTimeFormat(localeOf(lang), { numeric: "auto", style: "short" });
  if (min < 1) return lang === "ta" ? "இப்போது" : "now";
  if (min < 60) return rtf.format(-min, "minute");
  if (hr < 24) return rtf.format(-hr, "hour");
  if (day < 7) return rtf.format(-day, "day");
  return new Intl.DateTimeFormat(localeOf(lang), { day: "numeric", month: "short" }).format(new Date(ts));
}

function parseISODate(isoDate: string): Date | null {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(isoDate);
  if (!m) return null;
  return new Date(Number(m[1]), Number(m[2]) - 1, Number(m[3]));
}

// ---- calendar export -----------------------------------------------------

const pad = (n: number) => String(n).padStart(2, "0");

function dateStamp(d: Date): string {
  return `${d.getFullYear()}${pad(d.getMonth() + 1)}${pad(d.getDate())}`;
}

/** Date-time stamp "YYYYMMDDTHHMMSS" for a timed event. */
function dateTimeStamp(isoDate: string, time: string): Date | null {
  const d = parseISODate(isoDate);
  if (!d) return null;
  const m = /^(\d{1,2}):(\d{2})$/.exec(time.split(",")[0].trim());
  if (m) d.setHours(Number(m[1]), Number(m[2]), 0, 0);
  return d;
}

/** Build a valid .ics blob URL for an event/service post. Caller revokes it. */
export function buildICS(post: Post, lang: Lang): string | null {
  if (!post.startDate) return null;
  const title = post.title[lang] || post.title.en || post.title.ta;
  const loc = post.location[lang] || post.location.en || post.location.ta;

  let dtStartLine: string;
  let dtEndLine: string;

  if (post.startTime) {
    // Timed event. Default to a 1-hour block when no end time is given.
    const start = dateTimeStamp(post.startDate, post.startTime);
    if (!start) return null;
    const end = post.endTime
      ? dateTimeStamp(post.endDate ?? post.startDate, post.endTime)
      : null;
    const endDate = end ?? new Date(start.getTime() + 60 * 60 * 1000);
    const fmt = (d: Date) => `${dateStamp(d)}T${pad(d.getHours())}${pad(d.getMinutes())}00`;
    dtStartLine = `DTSTART:${fmt(start)}`;
    dtEndLine = `DTEND:${fmt(endDate)}`;
  } else {
    // All-day event: DATE-typed values with an exclusive (next-day) end.
    const start = parseISODate(post.startDate);
    if (!start) return null;
    const endSource = parseISODate(post.endDate ?? post.startDate) ?? start;
    const endExclusive = new Date(endSource.getTime() + 24 * 60 * 60 * 1000);
    dtStartLine = `DTSTART;VALUE=DATE:${dateStamp(start)}`;
    dtEndLine = `DTEND;VALUE=DATE:${dateStamp(endExclusive)}`;
  }

  const lines = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//CSI St Johns//Parish//EN",
    "BEGIN:VEVENT",
    `UID:${post.id}@csi-stjohns`,
    dtStartLine,
    dtEndLine,
    `SUMMARY:${escapeICS(title)}`,
    loc ? `LOCATION:${escapeICS(loc)}` : "",
    "END:VEVENT",
    "END:VCALENDAR",
  ].filter(Boolean);
  const blob = new Blob([lines.join("\r\n")], { type: "text/calendar" });
  return URL.createObjectURL(blob);
}

function escapeICS(s: string): string {
  return s.replace(/([,;\\])/g, "\\$1").replace(/\n/g, "\\n");
}
