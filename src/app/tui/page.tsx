import type { Metadata } from "next";
import Image from "next/image";
import tui from "../../../public/images/tui.png";
import { InstallBox } from "../install-box";
import { getReleases } from "../releases";
import { githubUrl, siteUrl } from "../site";
import { SiteFrame } from "../site-shell";

export const revalidate = 900;

export const metadata: Metadata = {
  title: "Optional terminal UI",
  description:
    "The optional terminal UI installed alongside the RustCode desktop ADE: the built-in coding agent inline by default, fullscreen when you want it, on any model including local ones through Ollama.",
  twitter: {
    card: "summary_large_image",
    title: "RustCode — Optional terminal UI",
    description: "The optional terminal companion to the RustCode desktop ADE.",
    images: ["/images/tui.png"],
  },
  alternates: {
    canonical: "/tui",
  },
  openGraph: {
    title: "RustCode — Optional terminal UI",
    description:
      "The rustcode terminal UI: inline by default, fullscreen when you want it, on any model including local ones through Ollama.",
    url: `${siteUrl}/tui`,
    type: "website",
    images: [
      {
        url: "/images/tui.png",
        width: 2400,
        height: 1800,
        alt: "RustCode running a thread",
      },
    ],
  },
};

export default async function TuiPage() {
  const { version } = await getReleases().catch(() => ({ version: null }));

  return (
    <SiteFrame current="/tui">
      <section className="hero wrap" aria-labelledby="tui-title">
        <h1 id="tui-title">The same agent, in your terminal</h1>
        <p className="hero-sub">
          Run the built-in agent on any model you have configured, including
          local ones through Ollama.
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
        <div className="shot is-terminal">
          <Image
            src={tui}
            alt="The rustcode terminal UI finishing a thread: the pull request merged and the worktree cleaned up"
            data-active
            quality={90}
            sizes="(min-width: 1240px) 1176px, 95vw"
            priority
          />
        </div>
      </section>

      <section className="section wrap" aria-labelledby="tui-inline-title">
        <header className="section-head" data-reveal>
          <h2 id="tui-inline-title">Fits the way you work</h2>
        </header>
        <div className="columns" data-reveal>
          <div>
            <h3>Inline by default</h3>
            <p>
              Your prompt and scrollback stay in place. Go fullscreen when you
              want the space.
            </p>
          </div>
          <div>
            <h3>One-shot prompts</h3>
            <p>
              Use <code>--prompt</code> to ask once and get back to your shell.
            </p>
          </div>
          <div>
            <h3>Sandboxed commands</h3>
            <p>Commands run inside an OS sandbox, with any provider.</p>
          </div>
        </div>
      </section>

      <section
        className="section wrap split is-install"
        aria-labelledby="tui-cta-title"
      >
        <header className="section-head">
          <h2 id="tui-cta-title">Install RustCode</h2>
          <p>
            The command comes with the desktop app. Prefer only the terminal?
            Add <code>--no-app</code>.
          </p>
        </header>
        <InstallBox
          anchor="install"
          version={version}
          note="macOS Apple silicon, Linux x86_64 and Windows x64. Linux ARM64 gets the command only."
        />
      </section>
    </SiteFrame>
  );
}
