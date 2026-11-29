'use client';
// The closing block of every page: write the idea in a sentence and it opens in WhatsApp, written.
// The placeholder cycles through real kinds of idea until the visitor types; with `chips`, buttons
// fill one in (the contact page, where no idea is shown elsewhere).
// Nothing is stored or sent from the page itself.
import { useEffect, useState } from 'react';
import { whatsappHref } from '@/site/contact';

type Props = { label: string; note: string; send: string; prefix: string; ideas: string[]; arrow: string; chips?: boolean };

export function Composer({ label, note, send, prefix, ideas, arrow, chips = false }: Props) {
  const [text, setText] = useState('');
  const [k, setK] = useState(0);
  useEffect(() => {
    if (!document.documentElement.classList.contains('motion')) return;
    const id = window.setInterval(() => setK((x) => (x + 1) % ideas.length), 3600);
    return () => window.clearInterval(id);
  }, [ideas.length]);
  return (
    <div>
      <div className="composer">
        <label htmlFor="idea-box">{label}</label>
        <textarea id="idea-box" value={text} placeholder={ideas[k]} onChange={(e) => setText(e.target.value)} rows={3} />
        <div className="composer-row">
          <small>{note}</small>
          <a className="btn" href={whatsappHref(`${prefix} ${text || ideas[k]}`)} target="_blank" rel="noopener" data-cta data-cta-main>
            {send} <span className="arrow">{arrow}</span>
          </a>
        </div>
      </div>
      {chips ? (
      <div className="composer-chips">
        {ideas.map((it) => (
          <button key={it} type="button" className="chip" onClick={() => setText(it)}>
            {it}
          </button>
        ))}
      </div>
      ) : null}
    </div>
  );
}
