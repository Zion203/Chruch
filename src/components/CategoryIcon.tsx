// Small line glyphs per content type. Stroked with currentColor so the
// caller tints them with the category's glass colour.

import type { ContentType } from "@/lib/types";

export function CategoryIcon({ type, size = 16 }: { type: ContentType; size?: number }) {
  const common = {
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.6,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true as const,
  };
  switch (type) {
    case "verse": // open book with a small cross above the gutter
      return (
        <svg {...common}>
          <path d="M12 7v13M12 7c-2-1.4-4.5-1.8-7-1.2v12c2.5-.6 5-.2 7 1.2 2-1.4 4.5-1.8 7-1.2v-12C16.5 5.2 14 5.6 12 7Z" />
          <path d="M12 5.2V2M10.6 3.4h2.8" />
        </svg>
      );
    case "service": // chalice
      return (
        <svg {...common}>
          <path d="M7 4h10M8 4c0 4 1.5 7 4 7s4-3 4-7M12 11v6M8.5 20h7M9.5 20c0-1.5 1-3 2.5-3s2.5 1.5 2.5 3" />
        </svg>
      );
    case "event": // calendar leaf with a pointed top edge
      return (
        <svg {...common}>
          <path d="M5 8.5 12 5l7 3.5V19a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1Z" />
          <path d="M8 12h8M8 15.5h5" />
        </svg>
      );
    case "announcement": // folded bulletin note
      return (
        <svg {...common}>
          <path d="M6 3h8l4 4v14H6Z" />
          <path d="M14 3v4h4M9 12h6M9 15.5h6M9 8.5h2" />
        </svg>
      );
    case "notification": // bell with a single radiating arc
      return (
        <svg {...common}>
          <path d="M9 17a3 3 0 0 0 6 0M6.5 17h11l-1.2-2.2V11a4.3 4.3 0 0 0-8.6 0v3.8Z" />
          <path d="M18.5 7.5a5 5 0 0 1 1 2.5" />
        </svg>
      );
  }
}
