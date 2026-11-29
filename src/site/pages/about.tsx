// About: "One line. No end." Why one line (beside the symbol in chrome), why Talos, how we hold
// ourselves, and the team (names and photos a visible placeholder until supplied).
import { Ph, WhenSupplied } from '@/components/placeholder';
import type { Locale } from '@/i18n/locales';
import { getMessages, pageCopy } from '@/i18n/messages';
import { PageHead } from '@/site/blocks';
import { Img } from '@/site/img';
import { Shell } from '@/site/shell';

export function About({ locale }: { locale: Locale }) {
  const m = getMessages(locale);
  const p = pageCopy(locale, 'about')!;
  const a = m.aboutPage;
  return (
    <Shell locale={locale} path="/about">
      <PageHead title={p.title} lead={p.lead} />
      <section className="sec wrap" style={{ paddingTop: 0 }}>
        <div className="two" style={{ alignItems: 'center' }}>
          <div>
            <h2 className="h2">{a.line.title}</h2>
            <p className="lead" style={{ marginTop: 22, maxWidth: '52ch' }}>
              {a.line.text}
            </p>
          </div>
          <Img name="symbol" alt={a.line.title} className="symbol-pic" sizes="(min-width: 760px) 55vw, 100vw" />
        </div>
      </section>
      <section className="sec wrap" style={{ paddingTop: 0 }}>
        <div className="two">
          <h2 className="h2">{a.name.title}</h2>
          <p className="lead" style={{ maxWidth: '58ch' }}>
            {a.name.text}
          </p>
        </div>
      </section>
      <section className="sec wrap" style={{ paddingTop: 0 }}>
        <div className="two">
          <h2 className="h2">{a.principles.title}</h2>
          <div className="rows">
            {a.principles.items.map((x) => (
              <div key={x.k}>
                <b>{x.k}</b>
                <span>{x.v}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="sec wrap" style={{ paddingTop: 0 }}>
        <div className="two">
          <h2 className="h2">{a.team.title}</h2>
          <div>
            <p className="lead">{a.team.text}</p>
            <WhenSupplied text={a.team.people}>
              <p className="note" style={{ marginTop: 22 }}>
                <Ph text={a.team.people} />
              </p>
            </WhenSupplied>
          </div>
        </div>
      </section>
    </Shell>
  );
}
