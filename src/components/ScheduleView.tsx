"use client";

import { useMemo } from "react";
import Link from "next/link";
import { useApp } from "./AppProvider";
import { CategoryIcon } from "./CategoryIcon";
import { getScheduleByWeekday } from "@/lib/store";
import { pick, t, weekdayName } from "@/lib/i18n";
import { formatTime } from "@/lib/format";

export function ScheduleView() {
  const { lang, posts } = useApp();
  const groups = useMemo(() => getScheduleByWeekday(posts), [posts]);

  if (groups.length === 0) {
    return (
      <div className="empty">
        <CategoryIcon type="service" size={44} />
        <p className="empty__body" style={{ marginTop: "1rem" }}>{t("empty_schedule", lang)}</p>
      </div>
    );
  }

  return (
    <div className="schedule">
      {groups.map((group) => (
        <section className="sched-day" key={group.weekday}>
          <h2 className="sched-day__name">{weekdayName(group.weekday, lang)}</h2>
          {group.services.map((svc) => (
            <Link href={`/post/${svc.id}`} className="sched-row" key={svc.id}>
              <span className="sched-row__time">{svc.startTime ? formatTime(svc.startTime, lang) : ""}</span>
              <span>
                <span className="sched-row__name">{pick(svc.title, lang)}</span>
                {pick(svc.location, lang) && <span className="sched-row__loc">{pick(svc.location, lang)}</span>}
              </span>
            </Link>
          ))}
        </section>
      ))}
    </div>
  );
}
