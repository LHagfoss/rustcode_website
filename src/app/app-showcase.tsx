"use client";

import Image from "next/image";
import { type KeyboardEvent, useRef, useState } from "react";
import appDashboard from "../../public/images/app-dashboard.png";
import appJobs from "../../public/images/app-jobs.png";
import appThread from "../../public/images/app-thread.png";

const views = [
  {
    key: "threads",
    label: "Threads",
    src: appThread,
    alt: "RustCode thread view: an agent reply rendered as a dashboard of merge traffic, next to a sidebar of threads grouped by project",
  },
  {
    key: "dashboard",
    label: "Dashboard",
    src: appDashboard,
    alt: "RustCode dashboard with spend, turns, an activity heatmap, models and harness usage",
  },
  {
    key: "loops",
    label: "Loops",
    src: appJobs,
    alt: "RustCode Loops page: six active loops with their last result and next run",
  },
] as const;

// Real screenshots of the app behind plain tabs. It only changes when asked:
// no timer, and nothing drawn over the screenshot.
export function AppShowcase() {
  const tabsRef = useRef<(HTMLButtonElement | null)[]>([]);
  const [active, setActive] = useState(0);

  function onKeyDown(event: KeyboardEvent) {
    const step =
      event.key === "ArrowRight" ? 1 : event.key === "ArrowLeft" ? -1 : 0;
    if (!step) return;
    event.preventDefault();
    const next = (active + step + views.length) % views.length;
    setActive(next);
    tabsRef.current[next]?.focus();
  }

  return (
    <div className="showcase">
      <div
        className="tabs"
        role="tablist"
        aria-label="App views"
        onKeyDown={onKeyDown}
      >
        {views.map((view, index) => (
          <button
            key={view.key}
            ref={(node) => {
              tabsRef.current[index] = node;
            }}
            type="button"
            role="tab"
            id={`showcase-tab-${view.key}`}
            aria-selected={index === active}
            aria-controls="showcase-panel"
            tabIndex={index === active ? 0 : -1}
            onClick={() => setActive(index)}
          >
            {view.label}
          </button>
        ))}
      </div>
      <div className="stage">
        <div
          id="showcase-panel"
          className="shot"
          role="tabpanel"
          aria-labelledby={`showcase-tab-${views[active].key}`}
        >
          {views.map((view, index) => (
            <Image
              key={view.key}
              src={view.src}
              alt={index === active ? view.alt : ""}
              aria-hidden={index === active ? undefined : true}
              data-active={index === active || undefined}
              quality={90}
              sizes="(min-width: 1240px) 1080px, (min-width: 700px) 90vw, 150vw"
              priority={index === 0}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
