"use client";

import { useRef, useState } from "react";

type Answer = "approved" | "denied";

// An example approval the visitor can answer. Nothing runs.
export function ApprovalDemo() {
  const [answer, setAnswer] = useState<Answer | null>(null);
  const approveRef = useRef<HTMLButtonElement>(null);
  const resetRef = useRef<HTMLButtonElement>(null);

  // The pressed button disappears, so focus moves to the one replacing it.
  function reply(next: Answer | null) {
    setAnswer(next);
    requestAnimationFrame(() =>
      (next ? resetRef : approveRef).current?.focus({ preventScroll: true }),
    );
  }

  return (
    <div className="approval">
      <p>I found the installer bug. Can I do a dry run to confirm the fix?</p>
      <code>pwsh ./install.ps1 -DryRun</code>
      <div className="approval-actions">
        {answer === null ? (
          <>
            <button
              ref={approveRef}
              type="button"
              className="pill pill-solid"
              onClick={() => reply("approved")}
            >
              Approve
            </button>
            <button
              type="button"
              className="pill pill-line"
              onClick={() => reply("denied")}
            >
              Deny
            </button>
          </>
        ) : (
          <button
            ref={resetRef}
            type="button"
            className="pill pill-line"
            onClick={() => reply(null)}
          >
            Ask again
          </button>
        )}
        <span aria-live="polite">
          {answer === "approved" && "Approved. The agent continues."}
          {answer === "denied" && "Denied. The command won't run."}
        </span>
      </div>
    </div>
  );
}
