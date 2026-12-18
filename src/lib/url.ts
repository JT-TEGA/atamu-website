/** Absolute site origin, from NEXT_PUBLIC_SITE_URL (set it in Vercel for production). */
export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000").replace(
  /\/$/,
  "",
);
