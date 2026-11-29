// Home: the hall. Every picture on the page comes from one scene (3d/build_hall.py).
// 0: the film, scrubbed by scroll (software, hardware, one team). 1: the hall whole, its three stations
// pinned. 2: each station, the same layout three times, its lines linking to the solution pages; the
// body's picture wipes from drawing to real. 3: how it goes. 4: what people ask. The footer closes
// every page at the hall's empty station. The logo is the header's alone: nothing below repeats it.
import { HallFilm } from '@/components/hall-film';
import { Wipe } from '@/components/wipe';
import type { Locale } from '@/i18n/locales';
import { pathFor } from '@/i18n/locales';
import { getMessages } from '@/i18n/messages';
import { jsonLd, Questions, Steps, Thing } from '@/site/blocks';
import { SITE_URL } from '@/site/env';
import { Shell } from '@/site/shell';
import sequences from '@/site/sequences.json';

// where the three stations stand in the wide picture, in percent (left, top of the pin)
const PINS: Record<string, [number, number]> = { mind: [18.5, 30], body: [50, 44], eyes: [81.5, 32] };
const SIZES = '(min-width: 861px) 55vw, 100vw';

export function Landing({ locale }: { locale: Locale }) {
  const m = getMessages(locale);
  const h = m.home;
  const hall = m.hall;
  const site = SITE_URL;
  const org = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'AB Talos',
    url: site,
    logo: `${site}/brand/abtalos-lockup-black.svg`,
    description: m.meta.description,
    areaServed: ['EG', 'SA', 'AE', 'KW', 'QA', 'GB'],
    knowsAbout: Object.values(m.solutions).map((s) => s.name),
  };
  return (
    <Shell locale={locale} path="/">
      <HallFilm
        words={hall.words}
        sub={hall.sub}
        beats={hall.beats}
        count={sequences.hall}
        poster={<Thing locale={locale} name="hall-end" sizes="100vw" priority />}
        cta={
          <a className="btn hall-cta" href="#send" data-cta>
            {m.cta.label} <span className="arrow">→</span>
          </a>
        }
      />

      <section className="sec wrap">
        <div className="roof">
          <div>
            <span className="lab">
              <b>00</b>
              <em>{hall.roof.k}</em>
            </span>
            <h2 className="h2 split">
              {hall.roof.a} <span>{hall.roof.b}</span>
            </h2>
          </div>
          <p className="lead">{hall.roof.text}</p>
        </div>
        <div className="plate map">
          <Thing locale={locale} name="wide" sizes="(min-width: 1440px) 1360px, 100vw" />
          {hall.stations.map((s, i) => (
            <a key={s.id} className="pin" href={`#${s.id}`} style={{ left: `${PINS[s.id][0]}%`, top: `${PINS[s.id][1]}%` }}>
              <span className="lab">
                <b>0{i + 1}</b>
                <em>{s.name}</em>
              </span>
            </a>
          ))}
        </div>
      </section>

      <section className="wrap stations">
        {hall.stations.map((s, i) => (
          <article key={s.id} className="station" id={s.id}>
            {s.id === 'body' ? (
              <Wipe
                real={<Thing locale={locale} name="arm" sizes={SIZES} />}
                drawing={<img src="/photos/arm-lines.webp" alt="" loading="lazy" decoding="async" draggable={false} />}
                realLabel={hall.wipe.real}
                drawLabel={hall.wipe.draw}
                label={hall.wipe.label}
              />
            ) : (
              <div className="plate">
                <Thing locale={locale} name={s.img} sizes={SIZES} />
              </div>
            )}
            <div>
              <span className="lab">
                <b>0{i + 1}</b>
                <em>{s.name}</em>
              </span>
              <h2 className="h2 split">
                {s.a} <span>{s.b}</span>
              </h2>
              <p className="lead">{s.text}</p>
              <ul className="list">
                {s.list.map((x, j) => {
                  const slug = (x as { slug?: string }).slug;
                  return (
                    <li key={x.t}>
                      <i>{String.fromCharCode(97 + j)}</i>
                      {slug ? (
                        <a href={pathFor(locale, `/solutions/${slug}`)}>
                          {x.t} <span className="arrow">→</span>
                        </a>
                      ) : (
                        <span>{x.t}</span>
                      )}
                    </li>
                  );
                })}
              </ul>
              {s.id === 'body' ? <p className="note">{hall.wipe.note}</p> : null}
            </div>
          </article>
        ))}
      </section>

      <section className="sec wrap">
        <div className="sec-head">
          <div>
            <span className="lab">
              <b>04</b>
              <em>{hall.how.k}</em>
            </span>
            <h2 className="h2 split">
              {hall.how.a} <span>{hall.how.b}</span>
            </h2>
          </div>
        </div>
        <Steps locale={locale} />
      </section>

      <section className="sec wrap" style={{ paddingTop: 0 }}>
        <Questions title={h.faq.title} items={h.faq.items} />
      </section>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(org) }} />
    </Shell>
  );
}
