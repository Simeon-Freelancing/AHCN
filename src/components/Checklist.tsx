"use client";

import { useEffect, useState } from "react";

const KEY = "achn-checklist";

export function Checklist({ items }: { items: readonly string[] }) {
  const [ticked, setTicked] = useState<string[]>([]);

  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(KEY) ?? "[]");
      if (Array.isArray(saved)) setTicked(saved);
    } catch {}
  }, []);

  function save(next: string[]) {
    setTicked(next);
    try {
      localStorage.setItem(KEY, JSON.stringify(next));
    } catch {}
  }

  // Ticks are remembered by wording, so reordering items keeps them on the right line.
  const count = items.filter((t) => ticked.includes(t)).length;

  return (
    <>
      <div className="count">
        <h2>Are you ready to ask for funding?</h2>
        <b className="lead" aria-live="polite">{count} of {items.length} ready</b>
      </div>
      <div className="meter"><i style={{ width: `${items.length ? (count / items.length) * 100 : 0}%` }} /></div>
      <ul className="check">
        {items.map((item) => (
          <li key={item}>
            <label className="tick">
              <input type="checkbox" checked={ticked.includes(item)} onChange={(e) => save(e.target.checked ? [...ticked, item] : ticked.filter((t) => t !== item))} />
              <span>{item}</span>
            </label>
          </li>
        ))}
      </ul>
      <p className="small gap">Every funder sets its own requirements, so check them before you apply. Your ticks are saved only in this browser.</p>
      <div className="btns"><button className="btn line" type="button" onClick={() => save([])}>Clear the checklist</button></div>
    </>
  );
}
