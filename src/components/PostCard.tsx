"use client";

/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import type { CSSProperties } from "react";
import type { Lang, Post } from "@/lib/types";
import { useApp } from "./AppProvider";
import { CategoryIcon } from "./CategoryIcon";
import { pick, t, typeLabel, weekdayName } from "@/lib/i18n";
import { dateBadge, formatDate, formatTime, relativeTime } from "@/lib/format";

function Eyebrow({ post, lang }: { post: Post; lang: Lang }) {
  const urgent = post.type === "notification" && post.notify;
  return (
    <span className={`eyebrow${urgent ? " eyebrow--urgent" : ""}`}>
      <span className="eyebrow__icon">
        <CategoryIcon type={post.type} size={15} />
      </span>
      <span className="eyebrow__label">{typeLabel(post.type, lang)}</span>
    </span>
  );
}

export function PostCard({ post, index = 0, preview = false }: { post: Post; index?: number; preview?: boolean }) {
  const { lang } = useApp();
  const style = { "--c": `var(--cat-${post.type})`, "--i": index } as CSSProperties;
  const urgent = post.type === "notification" && post.notify;
  const classes = ["card", post.type === "verse" ? "card--verse" : "", urgent ? "card--notify" : ""]
    .filter(Boolean)
    .join(" ");

  const badge = post.type === "event" && post.startDate ? dateBadge(post.startDate, lang) : null;
  const showWhen = post.type !== "service" && !badge;
  const hasExcerpt =
    (post.type === "announcement" || post.type === "notification" || post.type === "update") &&
    !!pick(post.body, lang);

  const inner = (
    <>
      {post.image && (
        <span className="card__image-wrap">
          <img className="card__image" src={post.image} alt="" loading="lazy" />
        </span>
      )}
      <div className="card__body">
        <div className="card__head">
          <Eyebrow post={post} lang={lang} />
          {badge && (
            <span className="date-badge" aria-hidden="true">
              <span className="date-badge__day">{badge.day}</span>
              <span className="date-badge__month">{badge.month}</span>
            </span>
          )}
          {showWhen && <span className="card__when">{relativeTime(post.createdAt, lang)}</span>}
        </div>

        {post.type === "verse" ? (
          <>
            <p className="card__verse">{pick(post.title, lang)}</p>
            {pick(post.reference, lang) && <span className="card__meta">{pick(post.reference, lang)}</span>}
          </>
        ) : (
          <h2 className="card__title">{pick(post.title, lang)}</h2>
        )}

        {post.type === "service" && (
          <>
            {post.startTime && (
              <div className="card__times">
                {post.startTime.split(",").map((time, i) => (
                  <span className="time-pill" key={i}>
                    {formatTime(time, lang)}
                  </span>
                ))}
              </div>
            )}
            <div className="card__meta">
              {post.weekday !== null && <span className="card__meta-item">{weekdayName(post.weekday, lang)}</span>}
              {pick(post.location, lang) && <span className="card__meta-item">{pick(post.location, lang)}</span>}
            </div>
          </>
        )}

        {hasExcerpt && <p className="card__excerpt">{pick(post.body, lang)}</p>}

        {post.type === "event" && (
          <div className="card__meta">
            {post.startDate && <span className="card__meta-item">{formatDate(post.startDate, lang)}</span>}
            {post.startTime && <span className="card__meta-item">{formatTime(post.startTime, lang)}</span>}
            {pick(post.location, lang) && <span className="card__meta-item">{pick(post.location, lang)}</span>}
          </div>
        )}

        {(post.type === "announcement" || post.type === "update") && post.startDate && (
          <div className="card__meta">
            <span className="card__meta-item">{formatDate(post.startDate, lang)}</span>
          </div>
        )}

        {post.pinned && (
          <div className="card__meta">
            <span className="pin-flag">
              <svg width="11" height="11" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M14 2 9 7H5l4 4-5 9 9-5 4 4V15l5-5h-4l-3-3Z" />
              </svg>
              {urgent ? t("urgent_label", lang) : t("pinned_label", lang)}
            </span>
          </div>
        )}
      </div>
    </>
  );

  if (preview) {
    return (
      <div className={classes} style={style}>
        {inner}
      </div>
    );
  }
  return (
    <Link href={`/post/${post.id}`} className={classes} style={style}>
      {inner}
    </Link>
  );
}
