// Remote (Supabase) data + auth operations. Used only when isRemoteEnabled().
// Each post is stored as one row: { id, created_at, updated_at, data jsonb }.

import type { Post } from "./types";
import { getSupabase, POSTS_TABLE, IMAGE_BUCKET } from "./supabase";

function client() {
  const sb = getSupabase();
  if (!sb) throw new Error("Supabase is not configured");
  return sb;
}

export async function listRemotePosts(): Promise<Post[]> {
  const { data, error } = await client()
    .from(POSTS_TABLE)
    .select("data")
    .order("created_at", { ascending: false });
  if (error) throw error;
  return (data ?? []).map((row) => (row as { data: Post }).data);
}

export async function upsertRemotePost(post: Post): Promise<void> {
  const { error } = await client()
    .from(POSTS_TABLE)
    .upsert({ id: post.id, created_at: post.createdAt, updated_at: post.updatedAt, data: post });
  if (error) throw error;
}

export async function removeRemotePost(id: string): Promise<void> {
  const { error } = await client().from(POSTS_TABLE).delete().eq("id", id);
  if (error) throw error;
}

export async function uploadRemoteImage(file: File): Promise<string> {
  const sb = client();
  const ext = (file.name.split(".").pop() || "jpg").toLowerCase();
  const id =
    typeof crypto !== "undefined" && crypto.randomUUID
      ? crypto.randomUUID()
      : `${Date.now()}-${Math.random().toString(36).slice(2)}`;
  const path = `${id}.${ext}`;
  const { error } = await sb.storage
    .from(IMAGE_BUCKET)
    .upload(path, file, { upsert: true, contentType: file.type || "image/jpeg" });
  if (error) throw error;
  return sb.storage.from(IMAGE_BUCKET).getPublicUrl(path).data.publicUrl;
}

// ---- auth (single admin account, created in the Supabase dashboard) -------

export async function signIn(email: string, password: string): Promise<void> {
  const { error } = await client().auth.signInWithPassword({ email, password });
  if (error) throw error;
}

export async function signOut(): Promise<void> {
  const sb = getSupabase();
  if (sb) await sb.auth.signOut();
}

export async function currentUserEmail(): Promise<string | null> {
  const sb = getSupabase();
  if (!sb) return null;
  const { data } = await sb.auth.getUser();
  return data.user?.email ?? null;
}
