// Contact: the composer right at the top (write it, it opens in WhatsApp), WhatsApp and email, and
// what happens next. The page's own composer is the closing block, so the footer's is left out.
import { Composer } from '@/components/composer';
import { Ph, WhenSupplied } from '@/components/placeholder';
import type { Locale } from '@/i18n/locales';
import { getMessages, pageCopy } from '@/i18n/messages';
import { Steps } from '@/site/blocks';
import { whatsappHref } from '@/site/contact';
import { Shell } from '@/site/shell';

export function Contact({ locale }: { locale: Locale }) {
  const m = getMessages(locale);
  const p = pageCopy(locale, 'contact')!;
  const c = m.contactPage;
  return (
    <Shell locale={locale} path="/contact" close={false}>
      <section className="page-head wrap two" style={{ alignItems: 'end' }}>
        <div>
          <h1 className="display">{p.title}</h1>
          <p className="lead" style={{ marginTop: 26 }}>
            {p.lead}
          </p>
        </div>
        <Composer label={m.composer.label} note={m.composer.note} send={m.composer.send} prefix={m.composer.prefix} ideas={m.home.also.map((s) => m.details.solutions[s as keyof typeof m.details.solutions].idea)} arrow="→" chips />
      </section>
      <section className="sec wrap" style={{ paddingTop: 0 }}>
        <div className="rows">
          <div>
            <b>{m.footer.whatsapp}</b>
            <span>
              <a className="link" href={whatsappHref(m.cta.whatsapp)} target="_blank" rel="noopener">
                {c.first} <span className="arrow">→</span>
              </a>
            </span>
          </div>
          <WhenSupplied text={m.footer.email}>
            <div>
              <b>{c.email}</b>
              <span>
                <Ph text={m.footer.email} />
              </span>
            </div>
          </WhenSupplied>
        </div>
      </section>
      <section className="sec wrap" style={{ paddingTop: 0 }}>
        <div className="sec-head">
          <h2 className="h2">{c.next}</h2>
        </div>
        <Steps locale={locale} />
      </section>
    </Shell>
  );
}
