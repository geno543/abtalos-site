// Solutions: the seven things we build, each as a row: its picture from the family, its name, what it
// is, the idea it answers (in the asker's words), and the way to its own page.
import { pathFor, type Locale } from '@/i18n/locales';
import { getMessages, pageCopy } from '@/i18n/messages';
import { PageHead, Steps, Thing } from '@/site/blocks';
import { solutionSlugs } from '@/site/data';
import { Shell } from '@/site/shell';

export function Solutions({ locale }: { locale: Locale }) {
  const m = getMessages(locale);
  const p = pageCopy(locale, 'solutions')!;
  return (
    <Shell locale={locale} path="/solutions">
      <PageHead title={p.title} lead={p.lead} />
      <section className="wrap">
        <ul className="sol-list">
          {solutionSlugs.map((s, i) => {
            const sol = m.solutions[s];
            const d = m.details.solutions[s];
            return (
              <li key={s} className="sol-row">
                <a href={pathFor(locale, `/solutions/${s}`)} tabIndex={-1} aria-hidden="true">
                  <Thing locale={locale} name={sol.img} sizes="(min-width: 760px) 45vw, 100vw" priority={i === 0} />
                </a>
                <div>
                  <span className="k">0{i + 1}</span>
                  <h2 className="h2">{sol.name}</h2>
                  <p className="lead">{sol.short}</p>
                  <blockquote>«{d.idea}»</blockquote>
                  <a className="link" href={pathFor(locale, `/solutions/${s}`)}>
                    {m.solutionsPage.open} {sol.name} <span className="arrow">→</span>
                  </a>
                </div>
              </li>
            );
          })}
        </ul>
      </section>
      <section className="sec wrap">
        <div className="sec-head">
          <h2 className="display">{m.home.how.title}</h2>
        </div>
        <Steps locale={locale} />
      </section>
    </Shell>
  );
}
