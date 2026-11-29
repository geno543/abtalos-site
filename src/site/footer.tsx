// The last screen of every page: the hall's empty station. What the visitor writes in the composer
// drafts a frame of light over the plinth, then opens in WhatsApp. Then a quiet strip: the lockup, the pages, where we work, email, the language, the legal
// line. No picture, no link farm.
import { Composer } from '@/components/composer';
import { DraftCanvas } from '@/components/draft-canvas';
import { Ph } from '@/components/placeholder';
import { otherLocale, pathFor, type Locale } from '@/i18n/locales';
import { getMessages, pageCopy } from '@/i18n/messages';
import { Thing } from '@/site/blocks';
import { Lockup } from '@/site/logo';
import sequences from '@/site/sequences.json';
import { pages } from '@/site/pages';

export function Footer({ locale, path, close = true }: { locale: Locale; path: string; close?: boolean }) {
  const m = getMessages(locale);
  const other = otherLocale(locale);
  return (
    <footer className="dark">
      {close ? (
        <section className="last" id="send">
          <div className="last-poster">
            <Thing locale={locale} name="draft" sizes="100vw" />
          </div>
          <DraftCanvas count={sequences.draft} />
          <div className="wrap last-in">
            <span className="lab">
              <em>{m.hall.close.k}</em>
            </span>
            <h2 className="h2 split">
              {m.hall.close.a} <span>{m.hall.close.b}</span>
            </h2>
            <p className="lead">{m.home.close.lead}</p>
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
