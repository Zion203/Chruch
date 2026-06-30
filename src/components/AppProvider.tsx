"use client";

// App-wide client state: language, theme, posts, and a tiny toast queue.
// Runs in one of two modes:
//   • remote (Supabase configured): posts are read/written to the cloud and
//     admin edits go live for everyone instantly.
//   • local (no Supabase): published posts.json + a this-device localStorage
//     working copy, published by downloading posts.json and pushing.

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import type { Lang, Post, ResolvedTheme, ThemePref } from "@/lib/types";
import {
  discardLocal as discardLocalStore,
  exportJson,
  getAllPosts,
  getStoredLang,
  getStoredTheme,
  hasLocalChanges,
  publishedPosts,
  removePost,
  setStoredLang,
  setStoredTheme,
  upsertPost,
} from "@/lib/store";
import { isRemoteEnabled } from "@/lib/supabase";
import { listRemotePosts, removeRemotePost, upsertRemotePost, uploadRemoteImage } from "@/lib/remote";
import { fileToResizedDataUrl } from "@/lib/image";

interface AppState {
  ready: boolean;
  remote: boolean;
  lang: Lang;
  setLang: (lang: Lang) => void;
  toggleLang: () => void;
  themePref: ThemePref;
  resolvedTheme: ResolvedTheme;
  cycleTheme: () => void;
  posts: Post[];
  dirty: boolean;
  savePost: (post: Post) => Promise<boolean>;
  deletePost: (id: string) => Promise<boolean>;
  uploadImage: (file: File) => Promise<string>;
  refreshPosts: () => Promise<void>;
  seedRemote: () => Promise<boolean>;
  discardLocal: () => void;
  exportPosts: () => void;
  toast: (message: string) => void;
}

const AppCtx = createContext<AppState | null>(null);

function systemTheme(): ResolvedTheme {
  if (typeof window === "undefined") return "light";
  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}
function resolve(pref: ThemePref): ResolvedTheme {
  return pref === "system" ? systemTheme() : pref;
}
const THEME_COLOR: Record<ResolvedTheme, string> = { light: "#F3F1EC", dark: "#16140F" };

export function AppProvider({ children }: { children: React.ReactNode }) {
  const remote = isRemoteEnabled();
  const [ready, setReady] = useState(false);
  const [lang, setLangState] = useState<Lang>("en");
  const [themePref, setThemePref] = useState<ThemePref>("system");
  const [resolvedTheme, setResolvedTheme] = useState<ResolvedTheme>("light");
  const [posts, setPosts] = useState<Post[]>([]);
  const [dirty, setDirty] = useState(false);
  const [toastMsg, setToastMsg] = useState<{ id: number; text: string } | null>(null);
  const toastTimer = useRef<number | null>(null);

  // Hydrate after mount (keeps SSR markup stable).
  useEffect(() => {
    setLangState(getStoredLang() ?? "en");
    setThemePref(getStoredTheme());
    (async () => {
      if (remote) {
        try {
          setPosts(await listRemotePosts());
        } catch {
          setPosts(getAllPosts()); // fall back to bundled posts.json
        }
      } else {
        setPosts(getAllPosts());
        setDirty(hasLocalChanges());
      }
      setReady(true);
    })();
  }, [remote]);

  // Mirror language to <html> for :lang() CSS + screen-reader pronunciation.
  useEffect(() => {
    if (!ready) return;
    document.documentElement.setAttribute("data-lang", lang);
    document.documentElement.lang = lang;
  }, [lang, ready]);

  // Resolve + apply theme; track system changes when in "system" mode.
  useEffect(() => {
    if (!ready) return;
    const apply = () => {
      const r = resolve(themePref);
      setResolvedTheme(r);
      document.documentElement.setAttribute("data-theme", r);
      const meta = document.querySelector('meta[name="theme-color"]');
      if (meta) meta.setAttribute("content", THEME_COLOR[r]);
    };
    apply();
    if (themePref !== "system") return;
    const mq = window.matchMedia("(prefers-color-scheme: dark)");
    mq.addEventListener("change", apply);
    return () => mq.removeEventListener("change", apply);
  }, [themePref, ready]);

  const setLang = useCallback((next: Lang) => {
    setLangState(next);
    setStoredLang(next);
  }, []);
  const toggleLang = useCallback(() => {
    setLangState((prev) => {
      const next: Lang = prev === "en" ? "ta" : "en";
      setStoredLang(next);
      return next;
    });
  }, []);
  const cycleTheme = useCallback(() => {
    setThemePref((prev) => {
      const order: ThemePref[] = ["light", "dark", "system"];
      const next = order[(order.indexOf(prev) + 1) % order.length];
      setStoredTheme(next);
      return next;
    });
  }, []);

  const refreshPosts = useCallback(async () => {
    if (remote) setPosts(await listRemotePosts());
    else setPosts(getAllPosts());
  }, [remote]);

  const seedRemote = useCallback(async (): Promise<boolean> => {
    if (!remote) return false;
    try {
      for (const p of publishedPosts()) await upsertRemotePost(p);
      setPosts(await listRemotePosts());
      return true;
    } catch {
      return false;
    }
  }, [remote]);

  const savePost = useCallback(
    async (post: Post): Promise<boolean> => {
      if (remote) {
        try {
          await upsertRemotePost(post);
          setPosts(await listRemotePosts());
          return true;
        } catch {
          return false;
        }
      }
      setPosts(upsertPost(post));
      setDirty(true);
      return true;
    },
    [remote]
  );

  const deletePost = useCallback(
    async (id: string): Promise<boolean> => {
      if (remote) {
        try {
          await removeRemotePost(id);
          setPosts(await listRemotePosts());
          return true;
        } catch {
          return false;
        }
      }
      setPosts(removePost(id));
      setDirty(true);
      return true;
    },
    [remote]
  );

  const uploadImage = useCallback(
    async (file: File): Promise<string> => {
      if (remote) return uploadRemoteImage(file);
      return fileToResizedDataUrl(file);
    },
    [remote]
  );

  const discardLocal = useCallback(() => {
    setPosts(discardLocalStore());
    setDirty(false);
  }, []);

  const exportPosts = useCallback(() => {
    const blob = new Blob([exportJson()], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "posts.json";
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }, []);

  const toast = useCallback((message: string) => {
    if (toastTimer.current) window.clearTimeout(toastTimer.current);
    setToastMsg({ id: Date.now(), text: message });
    toastTimer.current = window.setTimeout(() => setToastMsg(null), 2600);
  }, []);

  const value = useMemo<AppState>(
    () => ({
      ready,
      remote,
      lang,
      setLang,
      toggleLang,
      themePref,
      resolvedTheme,
      cycleTheme,
      posts,
      dirty,
      savePost,
      deletePost,
      uploadImage,
      refreshPosts,
      seedRemote,
      discardLocal,
      exportPosts,
      toast,
    }),
    [ready, remote, lang, setLang, toggleLang, themePref, resolvedTheme, cycleTheme, posts, dirty, savePost, deletePost, uploadImage, refreshPosts, seedRemote, discardLocal, exportPosts, toast]
  );

  return (
    <AppCtx.Provider value={value}>
      {children}
      <div className="toast-region" aria-live="polite" aria-atomic="true">
        {toastMsg && (
          <div className="toast" key={toastMsg.id} role="status">
            {toastMsg.text}
          </div>
        )}
      </div>
    </AppCtx.Provider>
  );
}

export function useApp(): AppState {
  const ctx = useContext(AppCtx);
  if (!ctx) throw new Error("useApp must be used within AppProvider");
  return ctx;
}
