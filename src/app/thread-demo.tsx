"use client";

import { type KeyboardEvent, useEffect, useRef, useState } from "react";
import { HarnessIcon, type HarnessId } from "./harness-icons";

type Status = "Working" | "Done";

const threads: {
  id: HarnessId;
  title: string;
  agent: string;
  branch: string;
  status: Status;
  prompt: string;
  reply: string;
}[] = [
  {
    id: "claude",
    title: "Add the login form",
    agent: "Claude Code · High",
    branch: "wt/login-form",
    status: "Working",
    prompt: "Add a login form and connect it to sign-in.",
    reply: "The form is in place. I'm connecting it to sign-in now.",
  },
  {
    id: "codex",
    title: "Speed up cold start",
    agent: "Codex · Medium",
    branch: "wt/cold-start",
    status: "Working",
    prompt: "Find out why the first launch is slow.",
    reply: "Settings load twice at launch. I'm removing the second read.",
  },
  {
    id: "gemini",
    title: "Bump the lockfile",
    agent: "Gemini CLI · Low",
    branch: "wt/lockfile",
    status: "Done",
    prompt: "Update the lockfile and run the tests.",
    reply: "The lockfile is up to date and the tests pass. Ready for review.",
  },
];

// Long enough that crossing a row on the way to another doesn't select it.
const HOVER_DELAY_MS = 90;

// An example of parallel threads. Hovering, focusing or clicking a thread
// opens it in the pane beside the list. Every pane shares one grid cell, so
// switching never moves the page, and the last thread stays open on leave.
export function ThreadDemo() {
  const tabsRef = useRef<(HTMLButtonElement | null)[]>([]);
  const timer = useRef<number | undefined>(undefined);
  const [active, setActive] = useState(0);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  function select(index: number) {
    window.clearTimeout(timer.current);
    setActive(index);
  }

  function onKeyDown(event: KeyboardEvent) {
    const step =
      event.key === "ArrowDown" ? 1 : event.key === "ArrowUp" ? -1 : 0;
    if (!step) return;
    event.preventDefault();
    const next = (active + step + threads.length) % threads.length;
    select(next);
    tabsRef.current[next]?.focus();
  }

  return (
    <div className="demo">
      <div
        className="demo-list"
        role="tablist"
        aria-label="Example threads"
        aria-orientation="vertical"
        onKeyDown={onKeyDown}
      >
        {threads.map((thread, index) => (
          <button
            key={thread.id}
            ref={(node) => {
              tabsRef.current[index] = node;
            }}
            type="button"
            role="tab"
            id={`demo-tab-${thread.id}`}
            aria-selected={index === active}
            aria-controls={`demo-panel-${thread.id}`}
            tabIndex={index === active ? 0 : -1}
            onPointerEnter={(event) => {
              if (event.pointerType !== "mouse") return;
              window.clearTimeout(timer.current);
              timer.current = window.setTimeout(
                () => setActive(index),
                HOVER_DELAY_MS,
              );
            }}
            onPointerLeave={() => window.clearTimeout(timer.current)}
            onClick={() => select(index)}
          >
            <span className="demo-icon">
              <HarnessIcon id={thread.id} />
            </span>
            <span>{thread.title}</span>
            <small data-status={thread.status}>{thread.status}</small>
          </button>
        ))}
      </div>
      <div className="demo-panes">
        {threads.map((thread, index) => (
          <div
            key={thread.id}
            id={`demo-panel-${thread.id}`}
            className="demo-pane"
            role="tabpanel"
            aria-labelledby={`demo-tab-${thread.id}`}
            data-active={index === active || undefined}
          >
            <p className="demo-meta">
              {thread.agent}
              <code>{thread.branch}</code>
            </p>
            <p className="demo-prompt">{thread.prompt}</p>
            <p className="demo-reply">{thread.reply}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
