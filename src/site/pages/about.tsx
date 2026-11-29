// About: "One line. No end." The symbol in chrome, why one line, why Talos, how we hold ourselves, how
// a project goes, and the team (names and photos a visible placeholder until supplied).
import { Ph, WhenSupplied } from '@/components/placeholder';
import type { Locale } from '@/i18n/locales';
import { getMessages, pageCopy } from '@/i18n/messages';
import { PageHead, Steps } from '@/site/blocks';
import { Img } from '@/site/img';
import { Shell } from '@/site/shell';

export function About({ locale }: { locale: Locale }) {
  const m = getMessages(locale);
  const p = pageCopy(locale, 'about')!;
  const a = m.aboutPage;
  return (
    <Shell locale={locale} path="/about">
      <PageHead title={p.title} lead={p.lead} />
      <section className="wrap">
        <Img name="symbol" alt={a.line.title} className="symbol-pic" sizes="(min-width: 1440px) 1360px, 100vw" priority />
      </section>
      <section className="sec wrap">
        <div className="two">
          <h2 className="h2">{a.line.title}</h2>
          <p className="lead" style={{ maxWidth: '58ch' }}>
            {a.line.text}
          </p>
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
        <div className="sec-head">
          <h2 className="h2">{m.home.how.title}</h2>
        </div>
        <Steps locale={locale} />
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
