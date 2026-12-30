import Link from "next/link";
import { AppShowcase } from "./app-showcase";
import { ApprovalDemo } from "./approval-demo";
import { HarnessIcon, type HarnessId } from "./harness-icons";
import { InstallBox } from "./install-box";
import { getReleases } from "./releases";
import {
  githubUrl,
  siteAlternateNames,
  siteDescription,
  siteImage,
  siteName,
  siteUrl,
} from "./site";
import { SiteFrame } from "./site-shell";
import { ThreadDemo } from "./thread-demo";
export const revalidate = 900;
const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${siteUrl}/#organization`,
      name: siteName,
      alternateName: siteAlternateNames,
      url: siteUrl,
      logo: `${siteUrl}/images/rustcode-logo.png`,
      sameAs: [githubUrl],
    },
    {
      "@type": "WebSite",
      "@id": `${siteUrl}/#website`,
      url: siteUrl,
      name: siteName,
      alternateName: siteAlternateNames,
      description: siteDescription,
      publisher: { "@id": `${siteUrl}/#organization` },
    },
    {
      "@type": "SoftwareApplication",
      "@id": `${siteUrl}/#software`,
      name: siteName,
      alternateName: siteAlternateNames,
      publisher: { "@id": `${siteUrl}/#organization` },
      downloadUrl: `${githubUrl}/releases/latest`,
      description: siteDescription,
      url: siteUrl,
      image: `${siteUrl}${siteImage}`,
      applicationCategory: "DeveloperApplication",
      applicationSubCategory: "Agentic development environment (ADE)",
      operatingSystem: "macOS, Linux, Windows",
      license: "https://www.apache.org/licenses/LICENSE-2.0",
      offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
      featureList: [
        "Per-thread agent, model and effort",
        "Parallel threads in separate git worktrees",
        "Threads that start and message other threads",
        "Approvals, per-turn checkpoints and review",
      ],
      sameAs: [githubUrl],
    },
  ],
};

const harnesses: { id: HarnessId; name: string }[] = [
  { id: "claude", name: "Claude Code" },
  { id: "codex", name: "Codex" },
  { id: "gemini", name: "Gemini CLI" },
  { id: "opencode", name: "OpenCode" },
  { id: "pi", name: "Pi" },
  { id: "rustcode", name: "RustCode" },
];

export default async function Home() {
  const { version } = await getReleases().catch(() => ({ version: null }));
  return (
    <SiteFrame current="/">
      <script
        type="application/ld+json"
        // biome-ignore lint/security/noDangerouslySetInnerHtml: static JSON-LD
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
        }}
      />

      <section className="hero wrap" aria-labelledby="hero-title">
        <h1 id="hero-title">
          Every coding agent,
          <br />
          one window
        </h1>
        <p className="hero-sub">
          Run Claude Code, Codex and more side by side. Open source and
          local-first.
        </p>
        <div className="actions">
          <a className="pill pill-solid" href="#install">
            Install RustCode
          </a>
          <a
            className="pill pill-line"
            href={githubUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            View source
          </a>
        </div>
        <AppShowcase />
      </section>

      <section className="section wrap" aria-labelledby="harness-title">
        <header className="section-head" data-reveal>
          <h2 id="harness-title">Bring the agents you already use</h2>
          <p>Pick one for each thread, with its own model and effort.</p>
        </header>
        <ul className="harnesses" data-reveal>
          {harnesses.map((harness) => (
            <li key={harness.id}>
              <HarnessIcon id={harness.id} />
              {harness.name}
            </li>
          ))}
        </ul>
      </section>

      <section className="section wrap" aria-labelledby="parallel-title">
        <header className="section-head" data-reveal>
          <h2 id="parallel-title">Run them in parallel</h2>
          <p>Give each thread its own git worktree, so changes stay apart.</p>
        </header>
        <div data-reveal>
          <ThreadDemo />
        </div>
      </section>

      <section
        className="section wrap split"
        aria-labelledby="control-title"
        data-reveal
      >
        <header className="section-head">
          <h2 id="control-title">Stay in control</h2>
          <p>
            Agents ask before they act. Every turn is a checkpoint you can
            return to, and you review the diff before it merges.
          </p>
        </header>
        <ApprovalDemo />
      </section>

      <section className="section wrap" aria-labelledby="open-title">
        <header className="section-head" data-reveal>
          <h2 id="open-title">Open source, on your machine</h2>
        </header>
        <div className="columns" data-reveal>
          <div>
            <h3>Read every line</h3>
            <p>
              The app and terminal UI share one Rust core, under Apache-2.0.
            </p>
            <a
              className="text-link"
              href={githubUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              Source on GitHub
            </a>
          </div>
          <div>
            <h3>Keep it local</h3>
            <p>
              Threads, settings and usage stay with you. No RustCode account.
            </p>
            <Link className="text-link" href="/docs">
              Read the docs
            </Link>
          </div>
          <div>
            <h3>Use the terminal</h3>
            <p>The same threads, from the rustcode command.</p>
            <Link className="text-link" href="/tui">
              See the terminal UI
            </Link>
          </div>
        </div>
      </section>

      <section
        className="section wrap split is-install"
        aria-labelledby="cta-title"
      >
        <header className="section-head">
          <h2 id="cta-title">Install RustCode</h2>
          <p>Free and open source. One command installs everything.</p>
        </header>
        <InstallBox
          anchor="install"
          version={version}
          note="macOS Apple silicon, Linux x86_64 and Windows x64."
        />
      </section>
    </SiteFrame>
  );
}
