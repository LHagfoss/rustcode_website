"use client";

import { useEffect, useState } from "react";

const rows = [
  [
    "Chart the merge queue",
    "Reading the last 14 days of merges…",
    "Dashboard ready · 248 merges",
  ],
  [
    "Add the login form",
    "Connecting the form to sign-in…",
    "Ready for review · 3 files changed",
  ],
  [
    "Fix the focus ring",
    "Checking keyboard navigation…",
    "Approve running the browser tests?",
  ],
  [
    "Speed up cold start",
    "Profiling the startup path…",
    "Startup time down by 180 ms",
  ],
  [
    "Search in settings",
    "Indexing settings by name…",
    "All 16 search tests passed",
  ],
  [
    "Bump the lockfile",
    "Checking dependency versions…",
    "Approve updating the lockfile?",
  ],
  [
    "Tidy the pricing page",
    "Adjusting the mobile layout…",
    "Preview ready for review",
  ],
  [
    "Compress hero images",
    "Comparing image sizes…",
    "Reduced image size by 42%",
  ],
];

export function ThreadActivity({ playing }: { playing: boolean }) {
  const [hover, point] = useState<number | null>(null);
  const [focus, select] = useState<number | null>(null);
  const [step, advance] = useState(0);
  const current = hover ?? focus;
  useEffect(() => {
    if (!playing || current !== null) return;
    const timer = setInterval(() => advance((n) => (n + 1) % 6), 1800);
    return () => clearInterval(timer);
  }, [playing, current]);
  const index =
    current ?? (playing && step > 0 && step < 5 ? (step < 3 ? 1 : 2) : null);
  const done = current === null && step % 2 === 0;
  return (
    <div className="thread-activity" onPointerLeave={() => point(null)}>
      <button
        type="button"
        className="next-thread"
        aria-label="Preview next thread"
        onClick={() => select(((focus ?? 0) + 1) % rows.length)}
        onBlur={() => select(null)}
      >
        <svg viewBox="0 0 16 16" aria-hidden="true">
          <path
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            d="M1 8h3l2-5 4 10 2-5h3"
          />
        </svg>
      </button>
      {rows.map(([title, work, result], i) => {
        const shown = index === i;
        const approval = i === 2 || i === 5;
        return (
          <div
            key={title}
            className="thread-row"
            style={{ top: `${31.2 + i * 3.35 + (i >= 6 ? 4.4 : 0)}%` }}
          >
            <button
              type="button"
              aria-label={title}
              aria-describedby={shown ? "thread-preview" : undefined}
              data-preview={shown || undefined}
              onPointerEnter={(e) => {
                if (e.pointerType === "mouse") point(i);
              }}
              onFocus={() => select(i)}
              onBlur={() => select(null)}
              onClick={() => select(i)}
              onKeyDown={(e) => {
                if (e.key === "Escape") {
                  select(null);
                  point(null);
                }
              }}
            />
            {shown && (
              <div
                id="thread-preview"
                role="tooltip"
                aria-live={current !== null ? "polite" : "off"}
                key={done ? "result" : "progress"}
              >
                <strong>{title}</strong>
                <span
                  className={
                    done || current !== null
                      ? approval
                        ? "waiting"
                        : "complete"
                      : "running"
                  }
                >
                  {done || current !== null ? result : work}
                </span>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
