// Home, direction A: "the idea becomes a thing". 1: an idea types itself in its owner's words and the
// thing it became appears beside it (four kinds of visitor; they can pick themselves). 2: each idea
// gets its own screen: the thing, the idea, what we build, in three lines. 3: what else we build.
// 4: how it goes. 5: what people ask. The footer closes with the composer (write it, send it).
import { IdeaHero } from '@/components/idea-hero';
import type { Locale } from '@/i18n/locales';
import { pathFor } from '@/i18n/locales';
import { getMessages } from '@/i18n/messages';
import { jsonLd, Questions, Spec, Steps, Thing } from '@/site/blocks';
import { DrawingSymbol } from '@/site/logo';
import { Shell } from '@/site/shell';
import { SITE_URL } from '@/site/env';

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
      <section className="hero wrap" aria-labelledby="hero-title">
        <IdeaHero
          ideas={m.ideas}
          pick={m.hero.pick}
          pictures={m.ideas.map((it, i) => (
            <Thing key={it.img} locale={locale} name={it.img} sizes="(min-width: 760px) 50vw, 100vw" priority={i === 0} />
          ))}
          head={
            <>
              <DrawingSymbol className="hero-symbol" />
              <h1 id="hero-title">{m.hero.title}</h1>
            </>
          }
          foot={<p className="lead">{m.hero.lead}</p>}
        />
      </section>

      {m.ideas.map((it, i) => (
        <section key={it.img} className="chap" aria-labelledby={`chap-${i}`}>
          <div className="chap-in wrap">
            <Thing locale={locale} name={it.img} className="chap-pic" sizes="(min-width: 760px) 55vw, 100vw" />
            <div>
              <span className="k">
                0{i + 1} · {it.who}
              </span>
              <h2 id={`chap-${i}`}>{it.thing}</h2>
              <blockquote>«{it.idea}»</blockquote>
              <Spec items={it.what} />
              <p className="tags">{it.tags}</p>
              <a className="link" href={pathFor(locale, it.href)}>
                {h.see} <span className="arrow">→</span>
              </a>
            </div>
          </div>
        </section>
      ))}

      <section className="sec wrap">
        <div className="also">
          <span className="k">{h.alsoTitle}</span>
          {h.also.map((s) => (
            <a key={s} className="chip" href={pathFor(locale, `/solutions/${s}`)}>
              {m.solutions[s as keyof typeof m.solutions].name}
            </a>
          ))}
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
