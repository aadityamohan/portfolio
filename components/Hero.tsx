"use client";

import { useEffect, useRef } from "react";
import type { Printer } from "@/lib/printer";

export default function Hero() {
  const host = useRef<HTMLDivElement>(null);
  const printer = useRef<Printer | null>(null);

  useEffect(() => {
    let gone = false;
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    import("@/lib/printer")
      .then(({ mountPrinter }) => (gone || !host.current ? null : mountPrinter(host.current, still)))
      .then((p) => {
        if (gone) p?.dispose();
        else printer.current = p;
      })
      .catch((e) => console.error("Receipt printer failed to load", e)); // decorative: the page stands without it
    return () => {
      gone = true;
      printer.current?.dispose();
      printer.current = null;
    };
  }, []);

  return (
    <section id="top" className="hero">
      <h1 className="hero-name">
        <span>Aaditya</span> <span>Mohan</span>
      </h1>
      <div className="hero-copy">
        <p>
          Full-stack engineer. I build the software behind the counter: point of sale,
          self-serve kiosks and device financing.
        </p>
        <div className="actions">
          <a className="btn btn-canary" href="#work">See the work</a>
          <button className="btn" type="button" onClick={() => printer.current?.print()}>
            Print a fresh copy
          </button>
        </div>
      </div>
      <div ref={host} className="hero-printer" aria-hidden />
    </section>
  );
}
