This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Vercel Analytics

The site includes Vercel Web Analytics and shows the project's total production
page views in the footer. Enable Web Analytics for the project in Vercel, then
add a Vercel access token with permission to read Web Analytics as
`VERCEL_ANALYTICS_TOKEN`. Vercel supplies `VERCEL_PROJECT_ID` automatically;
also set `VERCEL_TEAM_ID` for a team-owned project. See `.env.example` for the
local configuration shape.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.

## Moving to rustcode.download

The default build keeps rustcode.lhagfoss.com canonical. Attach both domains
to the same Vercel project. Once https://rustcode.download serves the app
with a valid certificate, set NEXT_PUBLIC_RUSTCODE_DOWNLOAD=1 in Vercel
production and redeploy. This updates canonical links, structured data,
robots.txt, the sitemap and installer commands together.

Check that an old /docs/install?ref=test URL returns 308 with the same path
and query on the new host. Keep the old host attached for existing links,
OAuth client metadata and installer URLs. Both installers should still return
307 to the matching GitHub script. Verify both properties in Search Console,
submit the new sitemap and use Change of Address for the old site.
