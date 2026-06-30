"use client";

import { useState } from "react";
import type { CSSProperties } from "react";
import { useRouter } from "next/navigation";
import { useApp } from "./AppProvider";
import { CategoryIcon } from "./CategoryIcon";
import { PostCard } from "./PostCard";
import { CONTENT_TYPES, type Bilingual, type ContentType, type Post } from "@/lib/types";
import { t, typeLabel, weekdayName } from "@/lib/i18n";

/* eslint-disable @next/next/no-img-element */
function newId(): string {
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
    return crypto.randomUUID();
  }
  return `p-${Date.now()}-${Math.random().toString(36).slice(2)}`;
}

function blankDraft(): Post {
  return {
    id: "",
    type: "announcement",
    title: { en: "", ta: "" },
    body: { en: "", ta: "" },
    reference: { en: "", ta: "" },
    startDate: null,
    endDate: null,
    startTime: null,
    endTime: null,
    location: { en: "", ta: "" },
    mapUrl: null,
    image: null,
    weekday: null,
    pinned: false,
    notify: false,
    createdAt: 0,
    updatedAt: 0,
  };
}

const isPartial = (p: Bilingual) => !!p.en.trim() !== !!p.ta.trim();
const isComplete = (p: Bilingual) => !!p.en.trim() && !!p.ta.trim();

export function PostForm({ existing }: { existing?: Post }) {
  const router = useRouter();
  const { lang, savePost, deletePost, uploadImage, toast } = useApp();
  const [draft, setDraft] = useState<Post>(() => existing ?? blankDraft());
  const [error, setError] = useState(false);
  const [showPreview, setShowPreview] = useState(false);
  const [imageLoading, setImageLoading] = useState(false);
  const [saving, setSaving] = useState(false);

  const editing = !!existing;

  function setBil(field: "title" | "body" | "reference" | "location", lng: "en" | "ta", value: string) {
    setDraft((d) => ({ ...d, [field]: { ...d[field], [lng]: value } }));
  }
  function set<K extends keyof Post>(field: K, value: Post[K]) {
    setDraft((d) => ({ ...d, [field]: value }));
  }
  function chooseType(type: ContentType) {
    // Clear the auto-urgent flag when leaving the notification type.
    setDraft((d) => ({ ...d, type, notify: type === "notification" ? true : false }));
  }

  async function onPickImage(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    e.target.value = ""; // allow re-picking the same file
    if (!file) return;
    setImageLoading(true);
    try {
      const url = await uploadImage(file);
      setDraft((d) => ({ ...d, image: url }));
    } catch {
      toast(t("save_failed", lang));
    } finally {
      setImageLoading(false);
    }
  }

  const isVerse = draft.type === "verse";
  const showBody = !isVerse;
  const showDate =
    draft.type === "event" || draft.type === "announcement" || draft.type === "notification" || draft.type === "update";
  const showService = draft.type === "service";
  const showEventTime = draft.type === "event";
  const showLocation = draft.type === "event" || draft.type === "service";

  function validate(): boolean {
    if (!isComplete(draft.title)) return false;
    if (showBody && isPartial(draft.body)) return false;
    if (isVerse && isPartial(draft.reference)) return false;
    if (showLocation && isPartial(draft.location)) return false;
    return true;
  }

  function buildPost(): Post {
    const now = Date.now();
    const clean = (s: string) => s.trim();
    const bil = (b: Bilingual): Bilingual => ({ en: clean(b.en), ta: clean(b.ta) });
    return {
      ...draft,
      id: draft.id || newId(),
      title: bil(draft.title),
      body: showBody ? bil(draft.body) : { en: "", ta: "" },
      reference: isVerse ? bil(draft.reference) : { en: "", ta: "" },
      location: showLocation ? bil(draft.location) : { en: "", ta: "" },
      startDate: showDate || showEventTime ? draft.startDate || null : null,
      endDate: showEventTime ? draft.endDate || null : null,
      startTime: showService || showEventTime ? (draft.startTime ? clean(draft.startTime) : null) : null,
      endTime: showEventTime ? draft.endTime || null : null,
      weekday: showService ? draft.weekday : null,
      mapUrl: showLocation && draft.mapUrl ? clean(draft.mapUrl) : null,
      createdAt: draft.createdAt || now,
      updatedAt: now,
    };
  }

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!validate()) {
      setError(true);
      return;
    }
    setSaving(true);
    const ok = await savePost(buildPost());
    setSaving(false);
    if (ok) {
      toast(t("toast_saved", lang));
      router.push("/admin");
    } else {
      toast(t("save_failed", lang));
    }
  }

  async function onDelete() {
    if (existing && window.confirm(t("confirm_delete", lang))) {
      const ok = await deletePost(existing.id);
      toast(ok ? t("toast_deleted", lang) : t("save_failed", lang));
      if (ok) router.push("/admin");
    }
  }

  const titleLabelEn = isVerse ? "field_verse_en" : "field_title_en";
  const titleLabelTa = isVerse ? "field_verse_ta" : "field_title_ta";

  return (
    <div className="admin">
      <div className="admin__head">
        <h1 className="admin__title">{editing ? t("admin_edit", lang) : t("admin_new", lang)}</h1>
      </div>

      <form className="form" onSubmit={onSubmit} noValidate>
        {/* type picker */}
        <div className="field">
          <span className="field__label">{t("field_type", lang)}</span>
          <div className="type-picker" role="group" aria-label={t("field_type", lang)}>
            {CONTENT_TYPES.map((type) => (
              <button
                key={type}
                type="button"
                className="type-card"
                aria-pressed={draft.type === type}
                onClick={() => chooseType(type)}
                style={{ "--c": `var(--cat-${type})` } as CSSProperties}
              >
                <span className="type-card__icon">
                  <CategoryIcon type={type} size={22} />
                </span>
                <span className="type-card__label">{typeLabel(type, lang)}</span>
              </button>
            ))}
          </div>
        </div>

        {/* title / verse text */}
        <fieldset className="fieldset">
          <div className="field__pair">
            <div className="field">
              <label className="field__label" htmlFor="title-en">{t(titleLabelEn, lang)}</label>
              {isVerse ? (
                <textarea id="title-en" className="textarea" value={draft.title.en} onChange={(e) => setBil("title", "en", e.target.value)} lang="en" />
              ) : (
                <input id="title-en" className="input" value={draft.title.en} onChange={(e) => setBil("title", "en", e.target.value)} lang="en" />
              )}
            </div>
            <div className="field">
              <label className="field__label" htmlFor="title-ta">{t(titleLabelTa, lang)}</label>
              {isVerse ? (
                <textarea id="title-ta" className="textarea textarea--ta" value={draft.title.ta} onChange={(e) => setBil("title", "ta", e.target.value)} lang="ta" />
              ) : (
                <input id="title-ta" className="input input--ta" value={draft.title.ta} onChange={(e) => setBil("title", "ta", e.target.value)} lang="ta" />
              )}
            </div>
          </div>
        </fieldset>

        {/* reference (verse only) */}
        {isVerse && (
          <div className="field__pair">
            <div className="field">
              <label className="field__label" htmlFor="ref-en">{t("field_reference_en", lang)}</label>
              <input id="ref-en" className="input" value={draft.reference.en} onChange={(e) => setBil("reference", "en", e.target.value)} lang="en" />
            </div>
            <div className="field">
              <label className="field__label" htmlFor="ref-ta">{t("field_reference_ta", lang)}</label>
              <input id="ref-ta" className="input input--ta" value={draft.reference.ta} onChange={(e) => setBil("reference", "ta", e.target.value)} lang="ta" />
            </div>
          </div>
        )}

        {/* body */}
        {showBody && (
          <div className="field__pair">
            <div className="field">
              <label className="field__label" htmlFor="body-en">{t("field_body_en", lang)}</label>
              <textarea id="body-en" className="textarea" value={draft.body.en} onChange={(e) => setBil("body", "en", e.target.value)} lang="en" />
            </div>
            <div className="field">
              <label className="field__label" htmlFor="body-ta">{t("field_body_ta", lang)}</label>
              <textarea id="body-ta" className="textarea textarea--ta" value={draft.body.ta} onChange={(e) => setBil("body", "ta", e.target.value)} lang="ta" />
            </div>
          </div>
        )}

        {/* photo (optional, any type) */}
        <div className="field">
          <span className="field__label">{t("field_image", lang)}</span>
          {draft.image ? (
            <div className="image-picker">
              <img className="image-picker__preview" src={draft.image} alt="" />
              <div className="image-picker__actions">
                <label className="btn btn--ghost">
                  {imageLoading ? t("field_image_loading", lang) : t("field_image_change", lang)}
                  <input type="file" accept="image/*" onChange={onPickImage} hidden />
                </label>
                <button type="button" className="btn btn--ghost" onClick={() => set("image", null)}>
                  {t("field_image_remove", lang)}
                </button>
              </div>
            </div>
          ) : (
            <label className="image-drop">
              <input type="file" accept="image/*" onChange={onPickImage} hidden />
              <span>{imageLoading ? t("field_image_loading", lang) : t("field_image_add", lang)}</span>
            </label>
          )}
        </div>

        {/* service: weekday + times */}
        {showService && (
          <div className="row-2">
            <div className="field">
              <label className="field__label" htmlFor="weekday">{t("field_weekday", lang)}</label>
              <select id="weekday" className="select" value={draft.weekday ?? ""} onChange={(e) => set("weekday", e.target.value === "" ? null : Number(e.target.value))}>
                <option value="">{t("select_placeholder", lang)}</option>
                {[0, 1, 2, 3, 4, 5, 6].map((wd) => (
                  <option key={wd} value={wd}>{weekdayName(wd, lang)}</option>
                ))}
              </select>
            </div>
            <div className="field">
              <label className="field__label" htmlFor="svc-time">{t("field_time", lang)}</label>
              <input id="svc-time" className="input" value={draft.startTime ?? ""} onChange={(e) => set("startTime", e.target.value)} placeholder="06:30, 08:30" inputMode="text" />
              <span className="field__hint">{t("field_time_hint", lang)}</span>
            </div>
          </div>
        )}

        {/* event: date + end date + times */}
        {showEventTime && (
          <>
            <div className="row-2">
              <div className="field">
                <label className="field__label" htmlFor="ev-date">{t("field_date", lang)}</label>
                <input id="ev-date" type="date" className="input" value={draft.startDate ?? ""} onChange={(e) => set("startDate", e.target.value || null)} />
              </div>
              <div className="field">
                <label className="field__label" htmlFor="ev-enddate">{t("field_end_date", lang)}</label>
                <input id="ev-enddate" type="date" className="input" value={draft.endDate ?? ""} onChange={(e) => set("endDate", e.target.value || null)} />
              </div>
            </div>
            <div className="row-2">
              <div className="field">
                <label className="field__label" htmlFor="ev-time">{t("field_time", lang)}</label>
                <input id="ev-time" type="time" className="input" value={draft.startTime ?? ""} onChange={(e) => set("startTime", e.target.value || null)} />
              </div>
              <div className="field">
                <label className="field__label" htmlFor="ev-endtime">{t("field_end_time", lang)}</label>
                <input id="ev-endtime" type="time" className="input" value={draft.endTime ?? ""} onChange={(e) => set("endTime", e.target.value || null)} />
              </div>
            </div>
          </>
        )}

        {/* announcement/notification optional date */}
        {showDate && !showEventTime && (
          <div className="field">
            <label className="field__label" htmlFor="an-date">{t("field_date", lang)}</label>
            <input id="an-date" type="date" className="input" value={draft.startDate ?? ""} onChange={(e) => set("startDate", e.target.value || null)} />
          </div>
        )}

        {/* location + map */}
        {showLocation && (
          <>
            <div className="field__pair">
              <div className="field">
                <label className="field__label" htmlFor="loc-en">{t("field_location_en", lang)}</label>
                <input id="loc-en" className="input" value={draft.location.en} onChange={(e) => setBil("location", "en", e.target.value)} lang="en" />
              </div>
              <div className="field">
                <label className="field__label" htmlFor="loc-ta">{t("field_location_ta", lang)}</label>
                <input id="loc-ta" className="input input--ta" value={draft.location.ta} onChange={(e) => setBil("location", "ta", e.target.value)} lang="ta" />
              </div>
            </div>
            <div className="field">
              <label className="field__label" htmlFor="mapurl">{t("field_mapurl", lang)}</label>
              <input id="mapurl" className="input" value={draft.mapUrl ?? ""} onChange={(e) => set("mapUrl", e.target.value || null)} placeholder="https://maps.app.goo.gl/…" inputMode="url" />
            </div>
          </>
        )}

        {/* switches */}
        <div className="switch-row">
          <label className="switch">
            <input type="checkbox" checked={draft.pinned} onChange={(e) => set("pinned", e.target.checked)} />
            <span className="switch__track" aria-hidden="true" />
            <span className="switch__label">{t("field_pinned", lang)}</span>
          </label>
          <label className="switch">
            <input type="checkbox" checked={draft.notify} onChange={(e) => set("notify", e.target.checked)} />
            <span className="switch__track" aria-hidden="true" />
            <span className="switch__label">{t("field_notify", lang)}</span>
          </label>
        </div>

        {error && (
          <p className="form-error" role="alert">
            <CategoryIcon type="notification" size={16} />
            {t("validation_missing", lang)}
          </p>
        )}

        {/* preview */}
        <div>
          <button type="button" className="btn btn--ghost btn--block" onClick={() => setShowPreview((v) => !v)} aria-expanded={showPreview}>
            {t("btn_preview", lang)}
          </button>
          {showPreview && isComplete(draft.title) && (
            <div className="preview" style={{ marginTop: "1rem" }}>
              <div className="preview__label">{t("btn_preview", lang)}</div>
              <PostCard post={{ ...buildPost(), createdAt: Date.now() }} preview />
            </div>
          )}
        </div>

        <div className="form__actions">
          <button type="submit" className="btn btn--primary" disabled={saving}>
            {saving ? t("saving", lang) : t("btn_save", lang)}
          </button>
          <button type="button" className="btn btn--ghost" onClick={() => router.push("/admin")}>{t("btn_cancel", lang)}</button>
          {editing && (
            <button type="button" className="btn btn--danger" onClick={onDelete}>{t("btn_delete", lang)}</button>
          )}
        </div>
      </form>
    </div>
  );
}
