// The last screen of every page: "What's your idea?" and the composer (the one action, written, into
// WhatsApp), then a quiet strip: the lockup, the pages, where we work, email, the language, the legal
// line. No picture, no link farm.
import { Composer } from '@/components/composer';
import { Ph } from '@/components/placeholder';
import { otherLocale, pathFor, type Locale } from '@/i18n/locales';
import { getMessages, pageCopy } from '@/i18n/messages';
import { Lockup } from '@/site/logo';
import { pages } from '@/site/pages';

export function Footer({ locale, path, close = true }: { locale: Locale; path: string; close?: boolean }) {
  const m = getMessages(locale);
  const other = otherLocale(locale);
  return (
    <footer>
      {close ? (
        <section className="close sec" id="send">
          <div className="wrap two">
            <div>
              <h2 className="display">{m.home.close.title}</h2>
              <p className="lead" style={{ marginTop: 24 }}>
                {m.home.close.lead}
              </p>
            </div>
            <Composer
              label={m.composer.label}
              note={m.composer.note}
              send={m.composer.send}
              prefix={m.composer.prefix}
              ideas={m.home.also.filter((s) => path !== `/solutions/${s}`).map((s) => m.details.solutions[s as keyof typeof m.details.solutions].idea)}
              arrow="→"
            />
          </div>
        </section>
      ) : null}
      <div className="wrap strip">
        <a href={pathFor(locale, '/')} aria-label={m.nav.home}>
          <Lockup tone="white" height={20} />
        </a>
        <nav aria-label={m.footer.sitemap}>
          {pages.map((s) => (
            <a key={s} href={pathFor(locale, `/${s}`)} aria-current={path === `/${s}` ? 'page' : undefined}>
              {pageCopy(locale, s)?.nav ?? s}
            </a>
          ))}
          {other ? (
            <a href={pathFor(other, path)} hrefLang={other} lang={other}>
              {m.nav.switchLocale}
            </a>
          ) : null}
        </nav>
        <div className="meta">
          <span>{m.footer.where}</span>
          <Ph text={m.footer.email} />
          <span>© 2026 {m.footer.rights}</span>
        </div>
      </div>
    </footer>
  );
}
