"use client";
import { useRef, useState } from "react";
import { BrandMark } from "./brand-mark";
import { HarnessIcon, type HarnessId } from "./harness-icons";

const threads = [
  {
    id: "claude",
    name: "Claude Code",
    title: "Add keyboard shortcuts",
    branch: "feat/shortcuts",
    prompt: "Let me open search with ⌘K or Ctrl K.",
    reply:
      "I added the shortcut to the existing keyboard handler. Ready to run the tests.",
    file: "src/shortcuts.ts",
    before: "if (e.metaKey) openSearch()",
    after: "if ((e.metaKey || e.ctrlKey) &&\n    e.key === 'k') openSearch()",
  },
  {
    id: "codex",
    name: "Codex",
    title: "Review the search fix",
    branch: "fix/search",
    prompt: "Review the empty search state.",
    reply:
      "Whitespace still triggers a request. Trim the query before checking its length.",
    file: "src/search.ts",
    before: "if (!query) return []",
    after: "if (!query.trim()) return []",
  },
  {
    id: "gemini",
    name: "Gemini CLI",
    title: "Trace the flaky test",
    branch: "test/results",
    prompt: "Why does the results test fail in CI?",
    reply:
      "The assertion runs before the results arrive. Wait for the first match to appear.",
    file: "tests/results.ts",
    before: "screen.getByText('README')",
    after: "await screen.findByText('README')",
  },
] as const;

export function ThreadDemo() {
  const [active, pick] = useState(0);
  const start = useRef<{ clientX: number; clientY: number } | null>(null);
  const [approved, setApproved] = useState(false);
  const thread = threads[active];
  return (
    <div className="demo-stage">
      <section
        className="demo"
        aria-label="Interactive thread demo"
        onTouchStart={(e) => {
          start.current = e.touches.length === 1 ? e.touches[0] : null;
        }}
        onTouchEnd={(e) => {
          if (start.current === null) return;
          const dx = start.current.clientX - e.changedTouches[0].clientX;
          if (
            Math.abs(dx) >
            Math.max(
              55,
              Math.abs(start.current.clientY - e.changedTouches[0].clientY),
            )
          )
            pick((active + Math.sign(dx) + threads.length) % threads.length);
          start.current = null;
        }}
      >
        <div className="demo-list">
          <div className="demo-project">
            <BrandMark /> rustcode <small>3 threads</small>
          </div>
          {threads.map((t, i) => (
            <button
              type="button"
              key={t.id}
              aria-pressed={i === active}
              onClick={() => pick(i)}
            >
              <span>
                <HarnessIcon id={t.id} />
                {t.name}
              </span>
              <strong>{t.title}</strong>
              <code>{t.branch}</code>
              <small
                className={
                  [approved ? "done" : "pending", "done", "working"][i]
                }
              >
                {
                  [
                    approved ? "Tests passed" : "Needs approval",
                    "Reviewed",
                    "Investigating",
                  ][i]
                }
              </small>
            </button>
          ))}
        </div>
        <div className="demo-thread" aria-live="polite">
          <div className="demo-bar">
            <b>{thread.title}</b>
            <code>
              <svg
                aria-hidden="true"
                viewBox="0 0 16 16"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.4"
              >
                <circle cx="4" cy="3" r="2" />
                <circle cx="4" cy="13" r="2" />
                <circle cx="12" cy="3" r="2" />
                <path d="M4 5v6M12 5Q12 9 4 9" />
              </svg>
              {thread.branch}
            </code>
          </div>
          <div className="demo-body" key={thread.id}>
            <p>{thread.prompt}</p>
            <strong>
              <HarnessIcon id={thread.id} />
              {thread.name}
            </strong>
            {thread.reply}
            <div className="demo-diff">
              <code>{thread.file}</code>
              <pre>− {thread.before}</pre>
              <pre>+ {thread.after}</pre>
            </div>
            {active === 0 ? (
              <div className="demo-approval">
                <code>
                  {approved ? "✓ 12 tests passed" : "$ bun test shortcuts"}
                </code>
                <button type="button" onClick={() => setApproved(!approved)}>
                  {approved ? "Reset demo" : "Approve demo"}
                </button>
              </div>
            ) : (
              <small>
                {active === 1
                  ? "Review complete · 1 suggestion"
                  : "Checking related tests…"}
              </small>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}

const harnesses: { id: HarnessId; name: string; tag: string }[] = [
  { id: "claude", name: "Claude Code", tag: "Anthropic" },
  { id: "codex", name: "Codex", tag: "OpenAI" },
  { id: "gemini", name: "Gemini CLI", tag: "Google" },
  { id: "opencode", name: "OpenCode", tag: "Open source" },
  { id: "pi", name: "Pi", tag: "Open source" },
  { id: "rustcode", name: "RustCode", tag: "Built in" },
];

export function AgentPicker() {
  const [selected, select] = useState(harnesses[0]);
  return (
    <section className="picker-panel" aria-label="Preview agent selection">
      <h3>Pick an agent for each thread</h3>
      <p>Choose a harness, then set the model and effort where supported.</p>
      <div className="agent-picker">
        {harnesses.map((h) => (
          <button
            type="button"
            key={h.id}
            aria-pressed={selected.id === h.id}
            onClick={() => select(h)}
          >
            <HarnessIcon id={h.id} />
            {h.name}
          </button>
        ))}
      </div>
      <div className="agent-choice" aria-live="polite">
        <HarnessIcon id={selected.id} />
        <strong>{selected.name}</strong> · {selected.tag}
        <small>New thread</small>
      </div>
    </section>
  );
}
