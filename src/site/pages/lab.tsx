// Lab: Unit 01, our own design study. Scroll opens it part by part (a 60-frame Blender sequence), then
// the same unit shown four ways (built, heat, space, drawn), then why we have a lab and what we are
// looking at. Labelled on the page as a design study, not a product for sale.
import { Sequence } from '@/components/sequence';
import type { Locale } from '@/i18n/locales';
import { getMessages, pageCopy } from '@/i18n/messages';
import { PageHead } from '@/site/blocks';
import { Img } from '@/site/img';
import sequences from '@/site/sequences.json';
import { Shell } from '@/site/shell';

export function Lab({ locale }: { locale: Locale }) {
  const m = getMessages(locale);
  const p = pageCopy(locale, 'lab')!;
  const l = m.labPage;
  return (
    <Shell locale={locale} path="/lab">
      <PageHead title={p.title} lead={p.lead} />
      <Sequence id="unit" className="dark" count={sequences.arm} dir="/seq/arm" acts={[0]} poster={<Img name="arm-apart" alt={m.alt.exploded} sizes="100vw" priority />}>
        <div className="seq-copy">
          <div className="wrap">
            <div>
              <h2 className="display">{l.unit.title}</h2>
              <p className="lead" style={{ marginTop: 18 }}>
                {l.unit.lead}
              </p>
            </div>
            <ul className="parts">
              {l.unit.parts.map((x) => (
                <li key={x}>{x}</li>
              ))}
            </ul>
          </div>
        </div>
      </Sequence>
      <section className="sec wrap">
        <div className="sec-head">
          <h2 className="h2">{l.views.title}</h2>
          <p className="note">{l.unit.note}</p>
        </div>
        <div className="views">
          {l.views.items.map((v) => (
            <figure key={v.t}>
              <Img name={v.img} alt={`${l.unit.title}: ${v.t}`} sizes="(min-width: 1080px) 25vw, (min-width: 760px) 50vw, 100vw" />
              <figcaption>
                <b>{v.t}</b>
                <span>{v.s}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>
      <section className="sec wrap" style={{ paddingTop: 0 }}>
        <div className="two">
          <h2 className="h2">{l.why.title}</h2>
          <p className="lead">{l.why.text}</p>
        </div>
      </section>
      <section className="sec wrap" style={{ paddingTop: 0 }}>
        <div className="two">
          <h2 className="h2">{l.areas.title}</h2>
          <div className="rows">
            {l.areas.items.map((a) => (
              <div key={a.k}>
                <b>{a.k}</b>
                <span>{a.v}</span>
              </div>
            ))}
          </div>
        </div>
        <p className="note" style={{ marginTop: 28 }}>
          {l.status}
        </p>
      </section>
    </Shell>
  );
}
