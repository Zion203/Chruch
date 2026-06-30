"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useApp } from "./AppProvider";
import { t } from "@/lib/i18n";

const FEED_ICON = (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M4 6h16M4 12h16M4 18h10" />
  </svg>
);
const SCHEDULE_ICON = (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <rect x="4" y="5" width="16" height="16" rx="2" />
    <path d="M4 9h16M8 3v4M16 3v4M12 13v4M9 13h3" />
  </svg>
);

export function BottomTabs() {
  const pathname = usePathname();
  const { lang } = useApp();

  const isFeed = pathname === "/" || pathname.startsWith("/post");
  const isSchedule = pathname.startsWith("/schedule");

  return (
    <nav className="tabs" aria-label={t("nav_primary", lang)}>
      <Link href="/" className={`tab${isFeed ? " tab--active" : ""}`} aria-current={isFeed ? "page" : undefined}>
        <span className="tab__icon">{FEED_ICON}</span>
        <span className="tab__label">{t("nav_feed", lang)}</span>
      </Link>
      <Link href="/schedule" className={`tab${isSchedule ? " tab--active" : ""}`} aria-current={isSchedule ? "page" : undefined}>
        <span className="tab__icon">{SCHEDULE_ICON}</span>
        <span className="tab__label">{t("nav_schedule", lang)}</span>
      </Link>
    </nav>
  );
}
