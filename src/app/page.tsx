"use client";

/* eslint-disable @next/next/no-img-element */
import { Shell } from "@/components/Shell";
import { Feed } from "@/components/Feed";
import { Visit } from "@/components/Visit";
import { useApp } from "@/components/AppProvider";
import { t } from "@/lib/i18n";

function Home() {
  const { lang } = useApp();
  return (
    <>
      <h1 className="visually-hidden">
        {t("app_name", lang)}, {t("app_locality", lang)} — {t("feed_heading", lang)}
      </h1>

      <figure className="hero">
        <img className="hero__img" src="/church.png" alt={t("app_name", lang)} />
        <figcaption className="hero__caption">{t("welcome", lang)}</figcaption>
      </figure>

      <Feed />
      <Visit />
    </>
  );
}

export default function HomePage() {
  return (
    <Shell>
      <Home />
    </Shell>
  );
}
