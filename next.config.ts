import type { NextConfig } from "next";

// The installers live in the rustcode repo (scripts/install.sh, install.ps1).
// Redirect to them instead of keeping copies here, so the served script never
// drifts from the one that matches the current release asset names. A stale
// copy once downloaded the post-1.45 harness tarball over users' server binary.
// Temporary (307) so clients never cache the target; `curl -fsSL` and
// PowerShell's `irm` both follow it.
const INSTALLER_BASE =
  "https://raw.githubusercontent.com/LHagfoss/rustcode/main/scripts";

const nextConfig: NextConfig = {
  /* config options here */
  reactCompiler: true,
  // The images are UI screenshots: small text goes soft at the default WebP
  // quality of 75. AVIF keeps full colour resolution, and 2400 is the hero's
  // 1180px column on a 2x screen, so it is not rescaled from 3840.
  images: {
    formats: ["image/avif", "image/webp"],
    qualities: [90],
    deviceSizes: [640, 828, 1080, 1280, 1920, 2400, 2880],
  },
  async redirects() {
    const installers = ["install.sh", "install.ps1"].map((file) => ({
      source: `/${file}`,
      destination: `${INSTALLER_BASE}/${file}`,
      permanent: false,
    }));
    if (process.env.NEXT_PUBLIC_RUSTCODE_DOWNLOAD !== "1") return installers;
    return [
      ...installers,
      {
        source: "/:path((?!oauth/|_next/|api/).*)",
        has: [{ type: "host", value: "rustcode[.]lhagfoss[.]com" }],
        destination: "https://rustcode.download/:path",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
