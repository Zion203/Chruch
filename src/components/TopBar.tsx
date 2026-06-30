"use client";

/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import { useApp } from "./AppProvider";
import { t } from "@/lib/i18n";

function ThemeGlyph({ theme, pref }: { theme: "light" | "dark"; pref: string }) {
  return (
    <span style={{ position: "relative", display: "inline-flex" }}>
      {theme === "dark" ? (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M21 12.8A8.5 8.5 0 1 1 11.2 3a6.5 6.5 0 0 0 9.8 9.8Z" />
        </svg>
      ) : (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <circle cx="12" cy="12" r="4.2" />
          <path d="M12 2v2.5M12 19.5V22M4.2 4.2l1.8 1.8M18 18l1.8 1.8M2 12h2.5M19.5 12H22M4.2 19.8 6 18M18 6l1.8-1.8" />
        </svg>
      )}
      {pref === "system" && <span className="theme-state" aria-hidden="true">A</span>}
    </span>
  );
}

export function TopBar() {
  const { lang, setLang, themePref, resolvedTheme, cycleTheme } = useApp();

  return (
    <header className="topbar">
      <div className="topbar__inner measure">
        <Link href="/" className="brand" aria-label={`${t("app_name", lang)}, ${t("app_locality", lang)}`}>
          <img className="brand__avatar" src="/church.png" alt="" width={38} height={38} />
          <span className="brand__text">
            <span className="brand__name">{t("app_name", lang)}</span>
            <span className="brand__loc">{t("app_locality", lang)}</span>
          </span>
        </Link>

        <div className="topbar__actions">
          <div className="seg-toggle" role="group" aria-label={t("toggle_language", lang)}>
            <button type="button" className="seg-toggle__opt" aria-pressed={lang === "en"} onClick={() => setLang("en")} lang="en">
              EN
            </button>
            <button type="button" className="seg-toggle__opt" aria-pressed={lang === "ta"} onClick={() => setLang("ta")} lang="ta">
              த
            </button>
          </div>

          <button
            type="button"
            className="icon-btn theme-btn"
            onClick={cycleTheme}
            aria-label={`${t("toggle_theme", lang)} — ${t(("theme_" + themePref) as "theme_light", lang)}`}
            title={t(("theme_" + themePref) as "theme_light", lang)}
          >
            <ThemeGlyph theme={resolvedTheme} pref={themePref} />
          </button>

          <Link href="/admin" className="icon-btn admin-entry" aria-label={t("admin_link", lang)} title={t("admin_link", lang)}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <rect x="5" y="11" width="14" height="9" rx="2" />
              <path d="M8 11V8a4 4 0 0 1 8 0v3" />
            </svg>
          </Link>
        </div>
      </div>
    </header>
  );
}
