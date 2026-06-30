"use client";

import Link from "next/link";
import type { CSSProperties } from "react";
import { useRouter } from "next/navigation";
import { useApp } from "./AppProvider";
import { CategoryIcon } from "./CategoryIcon";
import { pick, t, typeLabel } from "@/lib/i18n";
import { ADMIN_UNLOCK_KEY } from "@/lib/config";
import { signOut } from "@/lib/remote";
import type { Post } from "@/lib/types";

export function AdminList() {
  const { lang, posts, dirty, remote, deletePost, discardLocal, exportPosts, seedRemote, toast } = useApp();
  const router = useRouter();
  const ordered = [...posts].sort((a, b) => b.updatedAt - a.updatedAt);

  async function lockAdmin() {
    if (remote) await signOut();
    sessionStorage.removeItem(ADMIN_UNLOCK_KEY);
    router.push("/");
  }

  function onDiscard() {
    if (window.confirm(t("confirm_discard", lang))) {
      discardLocal();
      toast(t("toast_saved", lang));
    }
  }

  async function onDelete(post: Post) {
    if (window.confirm(t("confirm_delete", lang))) {
      const ok = await deletePost(post.id);
      toast(ok ? t("toast_deleted", lang) : t("save_failed", lang));
    }
  }

  return (
    <div className="admin">
      <div className="admin__head">
        <div>
          <h1 className="admin__title">{t("admin_title", lang)}</h1>
          <p className="admin__subtitle">{t("admin_subtitle", lang)}</p>
        </div>
      </div>

      <p className={`publish-note${dirty && !remote ? " publish-note--dirty" : ""}`}>
        {remote ? t("live_note", lang) : dirty ? t("local_changes_note", lang) : t("no_local_changes_note", lang)}
      </p>

      <Link href="/admin/new" className="btn btn--primary btn--block">
        + {t("admin_new", lang)}
      </Link>

      {ordered.length === 0 ? (
        <div style={{ marginTop: "1.5rem", textAlign: "center" }}>
          <p className="empty__body">{t("admin_empty", lang)}</p>
          {remote && (
            <button
              type="button"
              className="btn btn--ghost"
              style={{ marginTop: "1rem" }}
              onClick={async () => toast((await seedRemote()) ? t("toast_saved", lang) : t("save_failed", lang))}
            >
              {t("btn_load_samples", lang)}
            </button>
          )}
        </div>
      ) : (
        <div className="admin-list">
          {ordered.map((post) => (
            <div className="admin-item" key={post.id} style={{ "--c": `var(--cat-${post.type})` } as CSSProperties}>
              <span className="admin-item__chip" aria-hidden="true" />
              <span style={{ color: `var(--cat-${post.type})`, flex: "none", display: "flex" }}>
                <CategoryIcon type={post.type} size={18} />
              </span>
              <div className="admin-item__main">
                <div className="admin-item__type">{typeLabel(post.type, lang)}</div>
                <div className="admin-item__title">{pick(post.title, lang) || "—"}</div>
                {(post.pinned || (post.type === "notification" && post.notify)) && (
                  <div className="admin-item__flags">
                    {post.pinned ? `· ${t("pinned_label", lang)} ` : ""}
                    {post.type === "notification" && post.notify ? `· ${t("urgent_label", lang)}` : ""}
                  </div>
                )}
              </div>
              <div className="admin-item__actions">
                <Link href={`/admin/${post.id}`} className="icon-btn" aria-label={t("btn_edit", lang)} title={t("btn_edit", lang)}>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M12 20h9M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z" />
                  </svg>
                </Link>
                <button type="button" className="icon-btn" onClick={() => onDelete(post)} aria-label={t("btn_delete", lang)} title={t("btn_delete", lang)} style={{ color: "var(--cat-notification)" }}>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M4 7h16M9 7V5a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2M6 7l1 13a1 1 0 0 0 1 1h8a1 1 0 0 0 1-1l1-13" />
                  </svg>
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      <div style={{ marginTop: "2rem", display: "flex", gap: "var(--sp-3)", justifyContent: "center", flexWrap: "wrap" }}>
        {!remote && (
          <button type="button" className="btn btn--primary" onClick={exportPosts}>
            {t("btn_export", lang)}
          </button>
        )}
        {!remote && dirty && (
          <button type="button" className="btn btn--ghost" onClick={onDiscard}>
            {t("btn_discard_local", lang)}
          </button>
        )}
        <button type="button" className="btn btn--ghost" onClick={lockAdmin}>
          {remote ? t("admin_signout", lang) : t("admin_lock", lang)}
        </button>
      </div>
    </div>
  );
}
