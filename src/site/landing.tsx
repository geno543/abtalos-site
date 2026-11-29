// Home, direction A: "the idea becomes a thing". 1: one scene, told once: four ideas in their owners'
// words, each becoming the thing we built (a held scene on wide screens, four steps on a phone).
// 2: one statement (why one team), then what else we build, as pictures. 3: how it goes. 4: what people ask. The footer closes with the composer.
// The logo is the header's alone: nothing below repeats it.
import { IdeaScene } from '@/components/idea-scene';
import type { Locale } from '@/i18n/locales';
import { pathFor } from '@/i18n/locales';
import { getMessages } from '@/i18n/messages';
import { jsonLd, Questions, Steps, Thing } from '@/site/blocks';
import { SITE_URL } from '@/site/env';
import { Img } from '@/site/img';
import { Shell } from '@/site/shell';

// Each thing at work: the states that play before its finished picture (see idea-scene.tsx).
const STATES: Record<string, string[]> = {
  assistant: ['assistant-s1', 'assistant-s2', 'assistant-s3', 'assistant-s4'],
  device: ['device-off'],
  course: ['course-s2', 'course-s3'],
};
const SIZES = '(min-width: 761px) 50vw, 100vw';

export function Landing({ locale }: { locale: Locale }) {
  const m = getMessages(locale);
  const h = m.home;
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
      <IdeaScene
        title={m.hero.title}
        lead={m.hero.lead}
        see={h.see}
        pick={m.hero.pick}
        steps={m.ideas.map((it) => ({ who: it.who, idea: it.idea, thing: it.thing, what: it.what, href: pathFor(locale, it.href) }))}
        look={{ step: 1, count: 25, dir: '/seq/look' }}
        pictures={m.ideas.map((it, i) =>
          [...(STATES[it.img] ?? []), it.img].map((name, k, all) =>
            k === all.length - 1 ? (
              <Thing key={name} locale={locale} name={name} sizes={SIZES} priority={i === 0} />
            ) : (
              <Img key={name} name={name} alt="" sizes={SIZES} />
            ),
          ),
        )}
      />

      <section className="sec wrap statement">
        <p>{h.statement}</p>
      </section>

      <section className="sec wrap" style={{ paddingTop: 0 }}>
        <div className="sec-head">
          <h2 className="display">{h.alsoTitle}</h2>
          <a className="link" href={pathFor(locale, '/solutions')}>
            {m.pages.solutions.nav} <span className="arrow">→</span>
          </a>
        </div>
        <div className="tiles">
          {h.also.map((s) => {
            const sol = m.solutions[s as keyof typeof m.solutions];
            return (
              <a key={s} className="tile" href={pathFor(locale, `/solutions/${s}`)}>
                <span className="tile-pic">
                  <Thing locale={locale} name={sol.img} sizes="(min-width: 761px) 50vw, 100vw" />
                </span>
                <span className="tile-text">
                  <b>{sol.name}</b>
                  <span>{sol.short}</span>
                </span>
              </a>
            );
          })}
        </div>
      </section>

      <section className="sec wrap" style={{ paddingTop: 0 }}>
        <div className="sec-head">
          <h2 className="display">{h.how.title}</h2>
        </div>
        <Steps locale={locale} />
      </section>

      <section className="sec wrap">
        <Questions title={h.faq.title} items={h.faq.items} />
      </section>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(org) }} />
    </Shell>
  );
}
