"use client";

import { useMemo, useState } from "react";
import type { CSSProperties } from "react";
import Link from "next/link";
import { useApp } from "./AppProvider";
import { PostCard } from "./PostCard";
import { CategoryIcon } from "./CategoryIcon";
import { getVerseOfDay } from "@/lib/store";
import { CONTENT_TYPES, type ContentType } from "@/lib/types";
import { pick, t, typeLabel } from "@/lib/i18n";

type Filter = "all" | ContentType;

function VersePanel() {
  const { lang, posts } = useApp();
  const verse = useMemo(() => getVerseOfDay(posts), [posts]);
  if (!verse) return null;
  return (
    <Link href={`/post/${verse.id}`} className="verse-panel">
      <span className="verse-panel__label">{t("verse_of_day", lang)}</span>
      <span className="verse-panel__text">{pick(verse.title, lang)}</span>
      {pick(verse.reference, lang) && <span className="verse-panel__ref">{pick(verse.reference, lang)}</span>}
    </Link>
  );
}

export function Feed() {
  const { lang, posts } = useApp();
  const [filter, setFilter] = useState<Filter>("all");

  const verse = useMemo(() => getVerseOfDay(posts), [posts]);
  const visible = useMemo(() => {
    let list = posts;
    if (filter !== "all") list = list.filter((p) => p.type === filter);
    if (filter === "all" && verse) list = list.filter((p) => p.id !== verse.id);
    return list;
  }, [posts, filter, verse]);

  // On the All view, the verse panel already carries content, so an otherwise
  // empty list (only the verse exists) should not claim "nothing here".
  const versePanelCoversAll = filter === "all" && !!verse;

  return (
    <>
      {filter === "all" && <VersePanel />}

      <div className="chips" role="group" aria-label={t("filter_group", lang)}>
        <button type="button" className="chip" aria-pressed={filter === "all"} onClick={() => setFilter("all")}>
          {t("filter_all", lang)}
        </button>
        {CONTENT_TYPES.map((type) => (
          <button
            key={type}
            type="button"
            className="chip"
            aria-pressed={filter === type}
            onClick={() => setFilter(type)}
            style={{ "--c": `var(--cat-${type})` } as CSSProperties}
          >
            <span className="chip__icon">
              <CategoryIcon type={type} size={14} />
            </span>
            {typeLabel(type, lang)}
          </button>
        ))}
      </div>

      {posts.length === 0 ? (
        <div className="empty">
          <p className="empty__title">{t("empty_feed_title", lang)}</p>
          <p className="empty__body">{t("empty_feed_body", lang)}</p>
        </div>
      ) : visible.length === 0 ? (
        versePanelCoversAll ? null : (
          <div className="empty">
            <CategoryIcon type={filter === "all" ? "announcement" : filter} size={36} />
            <p className="empty__body" style={{ marginTop: "1rem" }}>{t("empty_filter", lang)}</p>
          </div>
        )
      ) : (
        <div className="feed">
          {visible.map((post, i) => (
            <PostCard key={post.id} post={post} index={i} />
          ))}
        </div>
      )}
    </>
  );
}
