/** Public address of the deployed site. Set NEXT_PUBLIC_SITE_URL in the
 *  hosting provider; Vercel's production domain is used as a fallback. */
export const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000")
).replace(/\/$/, "");
