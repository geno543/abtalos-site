// The bar every page shares: the lockup (linking home), four pages, the language switch to the SAME
// page, and the one call to action (data-cta, a follower that steps aside while a page's own door is on
// screen). On phones, a full-screen menu of its own (<details>, works without JS).
import { otherLocale, pathFor, type Locale } from '@/i18n/locales';
import { getMessages, pageCopy } from '@/i18n/messages';
import { whatsappHref } from '@/site/contact';
import { DrawingLockup } from '@/site/logo';

export function Header({ locale, path }: { locale: Locale; path: string }) {
  const m = getMessages(locale);
  const other = otherLocale(locale);
  const nav = (slug: string) => ({
    href: pathFor(locale, `/${slug}`),
    label: pageCopy(locale, slug)?.nav ?? slug,
    current: path === `/${slug}` || path.startsWith(`/${slug}/`),
  });
  const links = ['solutions', 'courses', 'lab', 'about'].map(nav);
  const contact = nav('contact');
  const arrow = <span className="arrow">→</span>;
  const langSwitch = other ? (
    <a href={pathFor(other, path)} hrefLang={other} lang={other} aria-label={m.nav.switchLocaleLabel} className="lang-switch">
      {m.nav.switchLocale}
    </a>
  ) : null;

  return (
    <header className="site-header" data-solid="false" data-tone={path === '/' ? 'dark' : 'paper'}>
      <div className="wrap bar">
        <a href={pathFor(locale, '/')} className="wordmark" aria-label={m.nav.home}>
          <DrawingLockup draw={path === '/'} />
        </a>
        <nav aria-label={m.nav.label} className="site-nav">
          {links.map((l) => (
            <a key={l.href} href={l.href} aria-current={l.current ? 'page' : undefined}>
              {l.label}
            </a>
          ))}
        </nav>
        <div className="site-tools">
          {langSwitch}
          <a href={contact.href} data-cta data-cta-follow className="btn">
            {m.cta.label}
          </a>
          <details className="site-menu">
            <summary aria-label={m.nav.menu}>
              <span className="burger" />
            </summary>
            <div className="site-menu-panel">
              <nav aria-label={m.nav.label} className="menu-links">
                {[...links, contact].map((l) => (
                  <a key={l.href} href={l.href} aria-current={l.current ? 'page' : undefined}>
                    {l.label}
                    {arrow}
                  </a>
                ))}
              </nav>
              <div className="menu-foot">
                <a href={whatsappHref(m.cta.whatsapp)} target="_blank" rel="noopener" className="btn" style={{ justifyContent: 'center' }}>
                  {m.cta.label} · {m.footer.whatsapp}
                </a>
                <p className="k">{m.footer.where}</p>
                {langSwitch}
              </div>
            </div>
          </details>
        </div>
      </div>
    </header>
  );
}
