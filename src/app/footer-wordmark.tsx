"use client";

export function FooterWordmark() {
  return (
    <div
      className="footer-wordmark"
      aria-hidden="true"
      onPointerMove={({ pointerType, currentTarget, clientX }) => {
        if (
          pointerType !== "mouse" ||
          window.matchMedia("(prefers-reduced-motion: reduce)").matches
        )
          return;
        const rect = currentTarget.getBoundingClientRect();
        currentTarget.style.setProperty(
          "--shine",
          `${((clientX - rect.left) / rect.width) * 100}%`,
        );
      }}
      onPointerLeave={(e) => e.currentTarget.style.removeProperty("--shine")}
    >
      RustCode
    </div>
  );
}
