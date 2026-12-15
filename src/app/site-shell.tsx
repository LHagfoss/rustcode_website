import Link from "next/link";
import type { ReactNode } from "react";
import { BrandMark } from "./brand-mark";
import { FooterWordmark } from "./footer-wordmark";
import { getReleases } from "./releases";
import { ScrollReveal } from "./scroll-reveal";
import { githubUrl } from "./site";
import { SiteHeader } from "./site-header";

export async function SiteFrame({
  current,
  children,
}: {
  current: "/" | "/tui" | "/docs" | "/changelog";
  children: ReactNode;
}) {
  const { version } = await getReleases().catch(() => ({ version: null }));

  return (
    <div className="site-shell">
      <SiteHeader current={current} version={version} />
      <main className="site-main">{children}</main>
      <ScrollReveal />
      <footer className="site-footer">
        <div className="wrap footer-main">
          <Link className="brand" href="/" aria-label="RustCode home">
            <BrandMark />
            RustCode
          </Link>
          <nav aria-label="Footer">
            <Link href="/tui">TUI</Link>
            <Link href="/docs">Docs</Link>
            <Link href="/changelog">Changelog</Link>
            <a href={githubUrl}>GitHub ↗</a>
            <Link href="/#install">Install ↓</Link>
          </nav>
          <small>
            © {new Date().getFullYear()}{" "}
            <a href={`${githubUrl}/blob/main/LICENSE`}>Apache-2.0</a>
          </small>
        </div>
        <FooterWordmark />
      </footer>
    </div>
  );
}
