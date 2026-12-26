import Image from "next/image";
import { Fragment, type ReactNode } from "react";
import { projects } from "@/lib/work";
import SplitDemo from "./SplitDemo";

function Shot({ id, alt }: { id: string; alt: string }) {
  return (
    <div className="shot">
      <Image src={`/work/${id}.webp`} alt={alt} width={960} height={640} sizes="(min-width: 1000px) 50vw, 100vw" />
      <Image className="shot-thermal" src={`/work/${id}-thermal.png`} alt="" width={960} height={640} unoptimized />
    </div>
  );
}

const visuals: Record<string, ReactNode> = {
  docsagent: <Shot id="docsagent" alt="DocsAgent answering a question about SLAs from its help-centre documents" />,
  healshore: <Shot id="healshore" alt="Healshore cardiac care page with a 3D human heart you can turn" />,
  splitter: <SplitDemo />,
  railbuild: <Shot id="railbuild" alt="RailBuild Pro dashboard drawing each project as railway track laid towards today, next to a list of what needs attention" />,
  whatsapp: <Shot id="whatsapp" alt="WhatsApp Sender partway through a send, with each person's status and the message they received" />,
  store: (
    <ol className="flow">
      <li><b>Sanity</b> stocks the shelves</li>
      <li><b>Auth0</b> knows the customer</li>
      <li><b>Stripe</b> takes the payment</li>
    </ol>
  ),
};

export default function Projects() {
  return (
    <section id="projects" className="projects">
      <h2>Projects</h2>
      {projects.map((p) => (
        <Fragment key={p.id}>
        {/* the sheet is sticky, so links need a target that stays put */}
        <span id={p.id} className="sheet-anchor" />
        <article className={`sheet sheet-${p.copy}`}>
          <div className="sheet-text">
            <h3>{p.name}</h3>
            <p className="sheet-kind">{p.kind}</p>
            <p className="sheet-summary">{p.summary}</p>
            <ul>{(p.points as readonly string[]).map((pt) => <li key={pt}>{pt}</li>)}</ul>
            <p className="slip-uses">{p.uses.join(", ")}</p>
          </div>
          <div className="sheet-visual">{visuals[p.id]}</div>
          {"demo" in p && (
            <div className="stub">
              <a className="btn btn-ink" href={p.demo} target="_blank" rel="noopener noreferrer">
                Open {p.name}
              </a>
              {"code" in p && (
                <a className="btn" href={p.code} target="_blank" rel="noopener noreferrer">Read the code</a>
              )}
              {"note" in p && <p>{p.note}</p>}
            </div>
          )}
        </article>
        </Fragment>
      ))}
    </section>
  );
}
