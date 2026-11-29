// The site's public origin, for canonical links, hreflang, the sitemap and OG URLs:
// 1. NEXT_PUBLIC_SITE_URL when the host sets it;
// 2. on Vercel, the project's production address, which Vercel provides at build time and which
//    becomes the custom domain (abtalos.com) as soon as one is attached;
// 3. otherwise a local preview.
const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL;
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || (vercel ? `https://${vercel}` : 'http://localhost:3000')).replace(/\/$/, '');

/** True for a public build (an https origin), where unsupplied placeholders are left out. */
export const isPublicBuild = SITE_URL.startsWith('https://');
