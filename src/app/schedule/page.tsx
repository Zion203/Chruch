"use client";

import { Shell } from "@/components/Shell";
import { ScheduleView } from "@/components/ScheduleView";
import { useApp } from "@/components/AppProvider";
import { t } from "@/lib/i18n";

function Schedule() {
  const { lang } = useApp();
  return (
    <>
      <h1 className="admin__title" style={{ marginBottom: "0.25rem" }}>
        {t("nav_schedule", lang)}
      </h1>
      <ScheduleView />
    </>
  );
}

export default function SchedulePage() {
  return (
    <Shell>
      <Schedule />
    </Shell>
  );
}
