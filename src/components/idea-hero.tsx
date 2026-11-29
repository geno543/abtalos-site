'use client';
// The home's first screen: an idea, in the words of the person who has it, types itself, and the thing
// it became appears beside it. Four kinds of visitor, four ideas, on a loop; the chips let a visitor
// pick their own. Without motion (or before JS) the first idea and its picture are simply there, whole.
import { useEffect, useRef, useState, type ReactNode } from 'react';

type Idea = { who: string; idea: string; thing: string };
type Props = { ideas: Idea[]; pictures: ReactNode[]; pick: string; head: ReactNode; foot: ReactNode };

export function IdeaHero({ ideas, pictures, pick, head, foot }: Props) {
  const [cur, setCur] = useState(0);
  const [shown, setShown] = useState(ideas[0].idea);
  const [done, setDone] = useState(true);
  const motion = useRef(false);
  const timers = useRef<number[]>([]);

  const clear = () => {
    timers.current.forEach((t) => window.clearTimeout(t));
    timers.current = [];
  };
  const play = (i: number) => {
    clear();
    setCur(i);
    if (!motion.current) {
      setShown(ideas[i].idea);
      setDone(true);
      return;
    }
    const text = ideas[i].idea;
    setShown('');
    setDone(false);
    for (let n = 1; n <= text.length; n++) timers.current.push(window.setTimeout(() => setShown(text.slice(0, n)), n * 32));
    timers.current.push(window.setTimeout(() => setDone(true), text.length * 32 + 60));
    timers.current.push(window.setTimeout(() => play((i + 1) % ideas.length), text.length * 32 + 4400));
  };

  useEffect(() => {
    motion.current = document.documentElement.classList.contains('motion');
    if (motion.current) timers.current.push(window.setTimeout(() => play(0), 2800));
    return clear;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <>
      <div className="hero-text">
        {head}
        <p className="say">
          <span className="q" aria-hidden="true">
            «
          </span>
          <span aria-live="polite">{shown}</span>
          <span className="caret" aria-hidden="true" />
          <span className="q" aria-hidden="true">
            »
          </span>
        </p>
        <div className="who" role="group" aria-label={pick}>
          {ideas.map((it, i) => (
            <button key={it.who} type="button" className="chip" aria-pressed={i === cur} onClick={() => play(i)}>
              {it.who}
            </button>
          ))}
        </div>
        {foot}
      </div>
      <div className="stage">
        {pictures.map((p, i) => (
          <div key={i} className="stage-pic" data-on={i === cur && done ? 'true' : 'false'}>
            {p}
          </div>
        ))}
        <p className="stage-cap">
          <b>{ideas[cur].thing}</b>
          <span>
            0{cur + 1} / 0{ideas.length}
          </span>
        </p>
      </div>
    </>
  );
}
