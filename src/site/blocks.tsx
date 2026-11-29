// The pieces the pages share: an inner page's head, a numbered spec list, the four steps, the questions
// (with FAQPage structured data, so search engines and AI assistants can read the answers), and a
// thing's picture.
import type { ReactNode } from 'react';
import type { Locale } from '@/i18n/locales';
import { getMessages } from '@/i18n/messages';
import { Img } from '@/site/img';

export function PageHead({ title, lead, crumb, pic, alt }: { title: string; lead: string; crumb?: ReactNode; pic?: string; alt?: string }) {
  return (
    <header className="page-head wrap">
      {crumb ? <nav className="crumb">{crumb}</nav> : null}
      <h1 className="display">{title}</h1>
      <p className="lead">{lead}</p>
      {pic ? <Img name={pic} alt={alt ?? ''} className="head-pic" sizes="(min-width: 1440px) 1360px, 100vw" priority /> : null}
    </header>
  );
}

export function Spec({ items }: { items: string[] }) {
  return (
    <ol className="spec">
      {items.map((w, k) => (
        <li key={w}>
          <i>0{k + 1}</i>
          {w}
        </li>
      ))}
    </ol>
  );
}

export function Steps({ locale }: { locale: Locale }) {
  const h = getMessages(locale).home.how;
  return (
    <ol className="steps">
      {h.steps.map((s, i) => (
        <li key={s.t}>
          <i>0{i + 1}</i>
          <b>{s.t}</b>
          <span>{s.s}</span>
        </li>
      ))}
    </ol>
  );
}

export function Questions({ title, items }: { title: string; items: { q: string; a: string }[] }) {
  const ld = { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: items.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) };
  return (
    <div className="two">
      <h2 className="h2">{title}</h2>
      <div className="faq">
        {items.map((f) => (
          <details key={f.q}>
            <summary>{f.q}</summary>
            <p>{f.a}</p>
          </details>
        ))}
      </div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(ld) }} />
    </div>
  );
}

/** Structured data as a script body: `<` escaped so no text can close the script tag. */
export function jsonLd(data: unknown): string {
  return JSON.stringify(data).replace(/</g, String.fromCharCode(92) + 'u003c');
}

/** A thing from the family, by its picture name, with its alt text from the messages. */
export function Thing({ locale, name, className, sizes, priority }: { locale: Locale; name: string; className?: string; sizes?: string; priority?: boolean }) {
  const alt = (getMessages(locale).alt as Record<string, string>)[name] ?? '';
  return <Img name={name} alt={alt} className={className} sizes={sizes ?? '(min-width: 900px) 55vw, 100vw'} priority={priority} />;
}
