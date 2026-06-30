// Persistence layer.
//
// Content model (git-as-CMS): the PUBLISHED posts live in src/data/posts.json,
// committed to the repo. Every visitor reads that file, so a push + redeploy
// updates the site for everyone. The admin edits a LOCAL working copy in
// localStorage (this device only), then exports posts.json to commit. Public
// visitors never write localStorage, so they always see the published content.

import type { Lang, Post, ThemePref } from "./types";
import publishedJson from "@/data/posts.json";

// Bump this suffix whenever the published posts.json should override any older
// local working copy left in a returning visitor's browser.
export const POSTS_KEY = "csi_stjohns_posts_v2";
export const LANG_KEY = "csi_stjohns_lang";
export const THEME_KEY = "csi_stjohns_theme";

const PUBLISHED: Post[] = publishedJson as unknown as Post[];

const hasWindow = () => typeof window !== "undefined";

// ---- posts ---------------------------------------------------------------

/** The committed/published posts (clone so callers can't mutate the import). */
function published(): Post[] {
  return PUBLISHED.map((p) => ({ ...p }));
}

/** The bundled sample posts — used to seed an empty remote database. */
export function publishedPosts(): Post[] {
  return published();
}

export function hasLocalChanges(): boolean {
  return hasWindow() && window.localStorage.getItem(POSTS_KEY) !== null;
}

export function getAllPosts(): Post[] {
  if (!hasWindow()) return sortFeed(published());
  const raw = window.localStorage.getItem(POSTS_KEY);
  if (raw === null) return sortFeed(published()); // public visitor — no write
  try {
    const parsed = JSON.parse(raw) as Post[];
    if (!Array.isArray(parsed)) return sortFeed(published());
    return sortFeed(parsed);
  } catch {
    return sortFeed(published());
  }
}

function writeLocal(posts: Post[]): void {
  if (hasWindow()) window.localStorage.setItem(POSTS_KEY, JSON.stringify(posts));
}

export function getPostById(id: string): Post | undefined {
  return getAllPosts().find((p) => p.id === id);
}

/** Insert or update a post in the local working copy. */
export function upsertPost(post: Post): Post[] {
  const all = getAllPosts();
  const idx = all.findIndex((p) => p.id === post.id);
  if (idx >= 0) all[idx] = post;
  else all.push(post);
  writeLocal(all);
  return sortFeed(all);
}

export function removePost(id: string): Post[] {
  const next = getAllPosts().filter((p) => p.id !== id);
  writeLocal(next);
  return next;
}

/** Drop the local working copy and revert to the published posts.json. */
export function discardLocal(): Post[] {
  if (hasWindow()) window.localStorage.removeItem(POSTS_KEY);
  return sortFeed(published());
}

/** Pretty-printed JSON of the current working set, for committing to the repo. */
export function exportJson(): string {
  return JSON.stringify(getAllPosts(), null, 2) + "\n";
}

// ---- derived views -------------------------------------------------------

/** Pinned first, then newest first. */
export function sortFeed(posts: Post[]): Post[] {
  return [...posts].sort((a, b) => {
    if (a.pinned !== b.pinned) return a.pinned ? -1 : 1;
    return b.createdAt - a.createdAt;
  });
}

/** Verse-of-the-day: latest pinned verse, else latest verse. */
export function getVerseOfDay(posts: Post[]): Post | undefined {
  const verses = posts.filter((p) => p.type === "verse");
  const pinned = verses.filter((p) => p.pinned).sort((a, b) => b.createdAt - a.createdAt);
  if (pinned.length) return pinned[0];
  return verses.sort((a, b) => b.createdAt - a.createdAt)[0];
}

/** Service posts grouped by weekday (Sun..Sat), each group time-sorted. */
export function getScheduleByWeekday(posts: Post[]): { weekday: number; services: Post[] }[] {
  const services = posts.filter((p) => p.type === "service" && p.weekday !== null);
  const groups: { weekday: number; services: Post[] }[] = [];
  for (let wd = 0; wd < 7; wd++) {
    const services_wd = services
      .filter((p) => p.weekday === wd)
      .sort((a, b) => earliestMinutes(a) - earliestMinutes(b));
    if (services_wd.length) groups.push({ weekday: wd, services: services_wd });
  }
  return groups;
}

/** Earliest time across a post's comma list, as minutes since midnight. */
function earliestMinutes(p: Post): number {
  if (!p.startTime) return Number.POSITIVE_INFINITY;
  const mins = p.startTime.split(",").map((t) => {
    const m = /^(\d{1,2}):(\d{2})$/.exec(t.trim());
    return m ? Number(m[1]) * 60 + Number(m[2]) : Number.POSITIVE_INFINITY;
  });
  return Math.min(...mins);
}

// ---- preferences ---------------------------------------------------------

export function getStoredLang(): Lang | null {
  if (!hasWindow()) return null;
  const v = window.localStorage.getItem(LANG_KEY);
  return v === "en" || v === "ta" ? v : null;
}

export function setStoredLang(lang: Lang): void {
  if (hasWindow()) window.localStorage.setItem(LANG_KEY, lang);
}

export function getStoredTheme(): ThemePref {
  if (!hasWindow()) return "system";
  const v = window.localStorage.getItem(THEME_KEY);
  return v === "light" || v === "dark" || v === "system" ? v : "system";
}

export function setStoredTheme(theme: ThemePref): void {
  if (hasWindow()) window.localStorage.setItem(THEME_KEY, theme);
}
