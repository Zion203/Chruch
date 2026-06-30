"use client";

import { useApp } from "./AppProvider";
import { t } from "@/lib/i18n";

const MAPS_URL = "https://maps.app.goo.gl/Y5aD7b6hE2oSRB8S8";

export function Visit() {
  const { lang } = useApp();
  return (
    <section className="visit">
      <p className="visit__label">{t("visit_us", lang)}</p>
      <p className="visit__addr">{t("parish_address", lang)}</p>
      <a className="btn btn--ghost visit__map" href={MAPS_URL} target="_blank" rel="noopener noreferrer">
        {t("open_in_maps", lang)}
      </a>
    </section>
  );
}
