"use client";

import { TopBar } from "./TopBar";
import { BottomTabs } from "./BottomTabs";
import { useApp } from "./AppProvider";

/** Page chrome: sticky top bar, centred main column, bottom tabs.
   Shows a quiet spinner until client state has hydrated. */
export function Shell({ children }: { children: React.ReactNode }) {
  const { ready } = useApp();
  return (
    <>
      <TopBar />
      <main className="app-main">
        <div className="measure">
          {ready ? (
            children
          ) : (
            <div className="boot" aria-hidden="true">
              <span className="spinner" />
            </div>
          )}
        </div>
      </main>
      <BottomTabs />
    </>
  );
}
