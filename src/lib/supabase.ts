// Optional Supabase backend. If the two NEXT_PUBLIC_ env vars are set, the app
// runs in "remote" mode: posts are read/written to Supabase and admin edits go
// live for everyone instantly. If they are absent, the app falls back to local
// mode (published posts.json + this-device localStorage) and nothing breaks.

import { createClient, type SupabaseClient } from "@supabase/supabase-js";

const URL = process.env.NEXT_PUBLIC_SUPABASE_URL;
const ANON = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

let client: SupabaseClient | null = null;

export function isRemoteEnabled(): boolean {
  return !!(URL && ANON);
}

export function getSupabase(): SupabaseClient | null {
  if (!URL || !ANON) return null;
  if (!client) client = createClient(URL, ANON);
  return client;
}

export const POSTS_TABLE = "posts";
export const IMAGE_BUCKET = "post-images";
