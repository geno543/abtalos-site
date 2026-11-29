// sitemap.xml for the static export: every page in every locale, with its alternates.
import type { MetadataRoute } from 'next';
import { locales, pathFor } from '@/i18n/locales';
import { details } from '@/site/data';
import { pages } from '@/site/pages';
import { SITE_URL } from '@/site/env';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  const site = SITE_URL;
  const detailPaths = Object.entries(details).flatMap(([section, slugs]) => slugs.map((s) => `/${section}/${s}`));
  const paths = ['/', ...pages.map((p) => `/${p}`), ...detailPaths];
  return paths.flatMap((path) =>
    locales.map((l) => ({
      url: site + pathFor(l, path),
      alternates: { languages: Object.fromEntries(locales.map((x) => [x, site + pathFor(x, path)])) },
    })),
  );
}
