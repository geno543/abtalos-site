// The <html>/<body> shell of every root layout (one per locale's route group), so `lang` and `dir`
// are static per tree. No font utility on <body>: globals.css picks the stack from <html lang>.
import type { ReactNode } from 'react';
import type { Metadata } from 'next';
import { fontVariables } from '@/fonts';
import { alternatesFor, direction, ogLocale, type Locale } from '@/i18n/locales';
import { getMessages, pageCopy } from '@/i18n/messages';
import { SITE_URL } from '@/site/env';

// Before the first paint: a reader who does not prefer reduced motion gets `html.motion`, the moving
// layout, so the page does not jump when GSAP arrives. Without it the still page is the page.
const MOTION_FLAG =
  "if(!matchMedia('(prefers-reduced-motion: reduce)').matches)document.documentElement.classList.add('motion')";

export function SiteDocument({ locale, children }: { locale: Locale; children: ReactNode }) {
  const m = getMessages(locale);
  return (
    <html lang={locale} dir={direction(locale)} className={fontVariables} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: MOTION_FLAG }} />
      </head>
      <body>
        <a href="#content" className="skip-link">
          {m.nav.skip}
        </a>
        {children}
      </body>
    </html>
  );
}

// The logo's favicons and app icons (public/, copied from brand/logo/final/) and the social card
// (the lockup over "Myths, made real.", 1200 x 630). Every route's metadata comes from metadataFor,
// so they are set once here.
const ICONS: Metadata['icons'] = {
  icon: [
    { url: '/favicon.ico', sizes: '48x48' },
    { url: '/favicon.svg', type: 'image/svg+xml' },
    { url: '/favicon-32.png', type: 'image/png', sizes: '32x32' },
    { url: '/favicon-16.png', type: 'image/png', sizes: '16x16' },
  ],
  apple: [{ url: '/apple-touch-icon-180.png', sizes: '180x180' }],
};
const OG_IMAGE = { url: '/brand/abtalos-og-1200x630.png', width: 1200, height: 630, alt: 'AB Talos. Myths, made real.' };

/**
 * Route metadata with canonical and hreflang pairs. `page` is an inner page's slug (its meta comes
 * from pages.<slug>.meta); `explicit` overrides both, for detail pages and anything else.
 */
export function metadataFor(locale: Locale, path: string, page?: string, explicit?: { title: string; description: string }): Metadata {
  const m = getMessages(locale);
  const meta = explicit ?? ((page && pageCopy(locale, page)?.meta) || m.meta);
  const site = SITE_URL;
  return {
    metadataBase: new URL(site),
    title: meta.title,
    description: meta.description,
    applicationName: m.brand.name,
    icons: ICONS,
    manifest: '/manifest.webmanifest',
    alternates: { canonical: alternatesFor(path)[locale], languages: alternatesFor(path) },
    openGraph: {
      title: meta.title,
      description: meta.description,
      locale: ogLocale(locale),
      type: 'website',
      siteName: m.brand.name,
      images: [OG_IMAGE],
    },
    twitter: {
      card: 'summary_large_image',
      title: meta.title,
      description: meta.description,
      images: [OG_IMAGE.url],
    },
  };
}
