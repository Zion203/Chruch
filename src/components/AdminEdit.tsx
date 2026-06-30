"use client";

import Link from "next/link";
import { useApp } from "./AppProvider";
import { PostForm } from "./PostForm";
import { t } from "@/lib/i18n";

export function AdminEdit({ id }: { id: string }) {
  const { lang, posts } = useApp();
  const post = posts.find((p) => p.id === id);

  if (!post) {
    return (
      <div className="empty">
        <p className="empty__title">{t("empty_feed_title", lang)}</p>
        <Link href="/admin" className="btn btn--ghost" style={{ marginTop: "1.25rem" }}>
          {t("admin_list_title", lang)}
        </Link>
      </div>
    );
  }

  return <PostForm existing={post} />;
}
