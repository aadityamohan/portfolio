"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useState } from "react";
import { evidence, keypad, ringUp } from "@/lib/work";

export default function Stack() {
  const [picked, setPicked] = useState<string[]>(["Flutter", "Redux", "Zustand"]);
  const reduce = useReducedMotion();
  const found = ringUp(picked);
  const toggle = (key: string) =>
    setPicked((p) => (p.includes(key) ? p.filter((k) => k !== key) : [...p, key]));
  const subject = encodeURIComponent(picked.length ? `A role using ${picked.join(", ")}` : "Hello");

  return (
    <section id="stack" className="stack">
      <div className="stack-intro">
        <h2>What are you hiring for?</h2>
        <p>Press the tools you need. The slip shows where I have used them.</p>
      </div>

      <div className="keypad">
        {Object.entries(keypad).map(([group, keys]) => (
          <div key={group} role="group" aria-label={group}>
            <h3>{group}</h3>
            <div className="keys">
              {keys.map((key) => (
                <button key={key} type="button" className="key" aria-pressed={picked.includes(key)} onClick={() => toggle(key)}>
                  {key}
                </button>
              ))}
            </div>
          </div>
        ))}
        <a className="till-peek" href="#till">
          <span>{found.length} of {evidence.length} match</span>
          <span>See the slip</span>
        </a>
      </div>

      <div id="till" className="till">
        <div className="till-slot" aria-hidden />
        <div className="slip torn-bottom">
          <p className="sr-only" role="status">
            {found.length} of {evidence.length} jobs and projects match
          </p>
          {picked.length === 0 && <p className="till-empty">Nothing picked yet. Press a key to start.</p>}
          <ul>
            <AnimatePresence initial={false}>
              {found.map((f) => (
                <motion.li
                  key={f.name}
                  initial={reduce ? false : { height: 0 }}
                  animate={{ height: "auto" }}
                  exit={reduce ? undefined : { height: 0 }}
                  transition={{ duration: 0.25, ease: [0.2, 0.9, 0.25, 1] }}
                >
                  <a href={f.href}>
                    <b>{f.name}</b>
                    <span>{f.hits.join(", ")}</span>
                  </a>
                </motion.li>
              ))}
            </AnimatePresence>
          </ul>
          <p className="till-total">
            <span>Matches</span>
            <span>{found.length} of {evidence.length}</span>
          </p>
          <div className="actions">
            <a className="btn btn-ink" href={`mailto:mohanaaditya@gmail.com?subject=${subject}`}>Email me about it</a>
            {picked.length > 0 && (
              <button type="button" className="btn" onClick={() => setPicked([])}>Clear</button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
