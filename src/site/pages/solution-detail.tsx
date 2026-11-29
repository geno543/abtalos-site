// One solution: crumb, title, lead and its picture; the idea it answers, in the asker's words; who it is
// for; what we build; how it goes; what we build it with; questions; what it is often built with.
import { notFound } from 'next/navigation';
import { pathFor, type Locale } from '@/i18n/locales';
import { getMessages, pageCopy } from '@/i18n/messages';
import { PageHead, Questions, Spec } from '@/site/blocks';
import { solutionSlugs, type SolutionSlug } from '@/site/data';
import { Shell } from '@/site/shell';

export function SolutionDetail({ locale, slug }: { locale: Locale; slug: string }) {
  if (!(solutionSlugs as readonly string[]).includes(slug)) notFound();
  const s = slug as SolutionSlug;
  const m = getMessages(locale);
  const d = m.details.solutions[s];
  const sol = m.solutions[s];
  const crumb = (
    <>
      <a href={pathFor(locale, '/solutions')}>{pageCopy(locale, 'solutions')?.nav}</a>
      <span aria-hidden="true">/</span>
      <span>{sol.name}</span>
    </>
  );
  return (
    <Shell locale={locale} path={`/solutions/${s}`}>
      <PageHead title={d.title} lead={d.lead} crumb={crumb} pic={sol.img} alt={(m.alt as Record<string, string>)[sol.img]} />
      <section className="sec wrap" style={{ paddingTop: 0 }}>
        <div className="two">
          <span className="k">{m.detail.idea}</span>
          <p className="h2">«{d.idea}»</p>
        </div>
      </section>
      <section className="sec wrap" style={{ paddingTop: 0 }}>
        <div className="two">
          <span className="k">{m.detail.for}</span>
          <p className="lead" style={{ maxWidth: '52ch' }}>
            {d.for}
          </p>
        </div>
      </section>
      <section className="sec wrap" style={{ paddingTop: 0 }}>
        <div className="two">
          <h2 className="h3">{m.detail.what}</h2>
          <Spec items={d.what} />
        </div>
      </section>
      <section className="sec wrap" style={{ paddingTop: 0 }}>
        <div className="two">
          <h2 className="h3">{m.detail.how}</h2>
          <Spec items={d.how} />
        </div>
      </section>
      <section className="sec wrap" style={{ paddingTop: 0 }}>
        <div className="two">
          <h2 className="h3">{m.detail.stack}</h2>
          <p className="stack-line">{d.stack}</p>
        </div>
      </section>
      <section className="sec wrap" style={{ paddingTop: 0 }}>
        <Questions title={m.detail.faq} items={d.faq} />
      </section>
      <section className="sec wrap" style={{ paddingTop: 0 }}>
        <div className="also">
          <span className="k">{m.detail.related}</span>
          {d.related.map((r) => (
            <a key={r} className="chip" href={pathFor(locale, `/solutions/${r}`)}>
              {m.solutions[r as SolutionSlug].name}
            </a>
          ))}
          <a className="link" href={pathFor(locale, '/solutions')} style={{ marginInlineStart: 'auto' }}>
            {m.detail.back} <span className="arrow">→</span>
          </a>
        </div>
      </section>
    </Shell>
  );
}
