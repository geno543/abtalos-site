// Courses: the laptop on session 1, the tracks, the formats, the rule that every course ends in a
// project, and one way to ask (WhatsApp). Dates, length and prices stay a visible placeholder until supplied.
import { Ph, WhenSupplied } from '@/components/placeholder';
import type { Locale } from '@/i18n/locales';
import { getMessages, pageCopy } from '@/i18n/messages';
import { PageHead } from '@/site/blocks';
import { whatsappHref } from '@/site/contact';
import { Shell } from '@/site/shell';

export function Courses({ locale }: { locale: Locale }) {
  const m = getMessages(locale);
  const p = pageCopy(locale, 'courses')!;
  const c = m.coursesPage;
  return (
    <Shell locale={locale} path="/courses">
      <PageHead title={p.title} lead={p.lead} pic="course" alt={m.alt.course} />
      <section className="sec wrap" style={{ paddingTop: 0 }}>
        <div className="sec-head">
          <h2 className="h2">{c.tracksTitle}</h2>
          <a className="btn" href={whatsappHref(c.askMessage)} target="_blank" rel="noopener" data-cta data-cta-main>
            {c.ask} <span className="arrow">→</span>
          </a>
        </div>
        <ul className="tracks">
          {c.tracks.map((t) => (
            <li key={t.name}>
              <b>{t.name}</b>
              <span>{t.text}</span>
              <em>{t.level}</em>
            </li>
          ))}
        </ul>
        <WhenSupplied text={c.prices}>
          <p className="note" style={{ marginTop: 22 }}>
            <Ph text={c.prices} />
          </p>
        </WhenSupplied>
      </section>
      <section className="sec wrap" style={{ paddingTop: 0 }}>
        <div className="two">
          <h2 className="h2">{c.formats.title}</h2>
          <div className="rows">
            {c.formats.items.map((f) => (
              <div key={f.k}>
                <b>{f.k}</b>
                <span>{f.v}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="sec wrap" style={{ paddingTop: 0 }}>
        <div className="two">
          <h2 className="h2">{c.project.title}</h2>
          <p className="lead">{c.project.text}</p>
        </div>
      </section>
    </Shell>
  );
}
