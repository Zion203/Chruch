"use client";

/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useApp } from "./AppProvider";
import { CategoryIcon } from "./CategoryIcon";
import { pick, t, typeLabel, weekdayName } from "@/lib/i18n";
import { buildICS, formatDate, formatTime } from "@/lib/format";
import type { CSSProperties } from "react";

export function PostDetail({ id }: { id: string }) {
  const router = useRouter();
  const { lang, posts, toast } = useApp();
  const post = posts.find((p) => p.id === id);

  function goBack() {
    if (typeof window !== "undefined" && window.history.length > 1) router.back();
    else router.push("/");
  }

  if (!post) {
    return (
      <div className="empty">
        <p className="empty__title">{t("empty_feed_title", lang)}</p>
        <Link href="/" className="btn btn--ghost" style={{ marginTop: "1.25rem" }}>
          {t("nav_feed", lang)}
        </Link>
      </div>
    );
  }

  const style = { "--c": `var(--cat-${post.type})` } as CSSProperties;
  const isVerse = post.type === "verse";
  const hasMeta = post.startDate || post.startTime || pick(post.location, lang) || post.weekday !== null;
  const canCalendar = (post.type === "event" || post.type === "service") && !!post.startDate;
  const body = pick(post.body, lang);

  function downloadICS() {
    if (!post) return;
    const url = buildICS(post, lang);
    if (!url) return;
    const a = document.createElement("a");
    a.href = url;
    a.download = `${post.id}.ics`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  async function share() {
    if (!post) return;
    const url = window.location.href;
    const title = pick(post.title, lang);
    if (navigator.share) {
      try {
        await navigator.share({ title, url });
      } catch {
        /* cancelled */
      }
    } else {
      try {
        await navigator.clipboard.writeText(url);
        toast(t("toast_link_copied", lang));
      } catch {
        /* clipboard blocked */
      }
    }
  }

  return (
    <article className={`detail${isVerse ? " detail--verse" : ""}`} style={style}>
      <button type="button" className="backlink" onClick={goBack}>
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M15 18l-6-6 6-6" />
        </svg>
        {t("back", lang)}
      </button>

      <div className="detail__eyebrow">
        <span className={`eyebrow${isVerse ? "" : ""}`}>
          <span className="eyebrow__icon">
            <CategoryIcon type={post.type} size={15} />
          </span>
          <span className="eyebrow__label">{typeLabel(post.type, lang)}</span>
        </span>
      </div>

      {isVerse ? (
        <div className="verse-detail">
          <h1 className="verse-detail__text">{pick(post.title, lang)}</h1>
          {pick(post.reference, lang) && <p className="verse-detail__ref">{pick(post.reference, lang)}</p>}
        </div>
      ) : (
        <>
          <h1 className="detail__title">{pick(post.title, lang)}</h1>

          {hasMeta && (
            <div className="detail__meta">
              {post.weekday !== null && <span className="detail__meta-item">{weekdayName(post.weekday, lang)}</span>}
              {post.startDate && (
                <span className="detail__meta-item">
                  {formatDate(post.startDate, lang)}
                  {post.endDate && post.endDate !== post.startDate ? ` – ${formatDate(post.endDate, lang)}` : ""}
                </span>
              )}
              {post.startTime && <span className="detail__meta-item">{formatTime(post.startTime, lang)}</span>}
              {pick(post.location, lang) && <span className="detail__meta-item">{pick(post.location, lang)}</span>}
            </div>
          )}

          {post.image && (
            <figure className="detail__figure">
              <img className="detail__image" src={post.image} alt="" />
            </figure>
          )}

          {body && (
            <div className="detail__body">
              {body.split(/\n\n+/).map((para, i) => (
                <p key={i}>{para}</p>
              ))}
            </div>
          )}
        </>
      )}

      {(canCalendar || post.mapUrl) && (
        <div className="detail__actions">
          {canCalendar && (
            <button type="button" className="btn btn--primary" onClick={downloadICS}>
              {t("add_to_calendar", lang)}
            </button>
          )}
          {post.mapUrl && (
            <a className="btn btn--ghost" href={post.mapUrl} target="_blank" rel="noopener noreferrer">
              {t("open_in_maps", lang)}
            </a>
          )}
          <button type="button" className="btn btn--ghost" onClick={share}>
            {t("share", lang)}
          </button>
        </div>
      )}
      {!canCalendar && !post.mapUrl && (
        <div className="detail__actions">
          <button type="button" className="btn btn--ghost" onClick={share}>
            {t("share", lang)}
          </button>
        </div>
      )}
    </article>
  );
}
