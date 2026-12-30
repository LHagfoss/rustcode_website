---
name: RustCode
description: Calm, precise marketing site for RustCode, the agentic development environment (ADE), and its terminal harness. Identity taken from the block-built "rc" logo.
colors:
  ground: "#0d0d0f"
  band: "#111114"
  surface: "#141417"
  surface-raised: "#19191d"
  well: "#0a0a0c"
  paper: "#f0e6e1"
  soft-copy: "#c4bcb8"
  muted-copy: "#a39d9a"
  quiet-copy: "#8a8481"
  slate: "#4a6577"
  accent: "#9cbcd0"
  rule: "rgba(240, 230, 225, 0.09)"
  rule-strong: "rgba(240, 230, 225, 0.18)"
typography:
  display:
    fontFamily: "Geist, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(30px, 3.2vw, 40px)"
    fontWeight: 420
    lineHeight: 1.18
    letterSpacing: "-0.025em"
  section-heading:
    fontFamily: "Geist, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(24px, 2.3vw, 28px)"
    fontWeight: 420
    lineHeight: 1.25
    letterSpacing: "-0.02em"
  body:
    fontFamily: "Geist, ui-sans-serif, system-ui, sans-serif"
    fontSize: "16px"
    lineHeight: 1.6
  mono:
    fontFamily: "Geist Mono, ui-monospace, monospace"
    use: "commands, versions, branch names, platform strings only"
rounded:
  card: "4px"
  window: "8px"
  action: "999px"
---

# RustCode site design

## World

The logo is the source: an "rc" built from flat rectangles, slate blue for the
r and warm off-white for the c, on near-black. The site carries that into
square, crisp geometry, warm paper-coloured text instead of cool white, and
slate as the only hue. No component library: every control is semantic HTML
styled in `src/app/globals.css`.

## Themes

Dark is the default. The header toggle saves `rustcode-theme` in localStorage
and `theme.ts` restores it in `<head>` before the first paint. Both palettes
are tokens at the top of `globals.css` (`:root` and
`:root[data-theme="light"]`). Components use tokens, never raw colours.
Screenshots stay dark in both themes because they show the real app.

## Rules

- **One idea per section.** A heading, one short line and at most one visual.
  No grids of mini app windows. Sections sit 120-208px apart.
- **Slate is structure, light slate is signal.** `--slate` fills the logo's r
  and list markers. `--accent` is for links, the active install tab and
  running status.
- **Quiet type.** Headings are regular weight (420), the line under them is
  smaller and in `--muted`. Everything reads from the left edge.
- **Pills for actions, 20px panels for content.**
- **Nothing covers the product.** No tooltips, docks or timers over
  screenshots.
- **Interactions change in place.** They never move the page. Hover, focus and
  click give the same result, and the selection stays on leave. Hover
  selection waits 90ms so crossing a row doesn't trigger it.
- **Little motion.** Short fades only, all off under
  `prefers-reduced-motion`.
- **Real product only.** Screenshots come from the app and terminal. The
  thread and approval examples are illustrative and run nothing. No
  testimonials or invented numbers.
- **One big wordmark** in the footer, with a reflection that follows the
  mouse.

## Homepage

Hero with real screenshots behind plain tabs, a row of harness logos, the
thread example (`thread-demo.tsx`), the approval example
(`approval-demo.tsx`), three text columns and the install box. `/tui` uses the
same sections and classes.
