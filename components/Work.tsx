import { jobs } from "@/lib/work";
import Barcode from "./Barcode";

export default function Work() {
  return (
    <section id="work" className="work">
      <h2 className="sr-only">Work</h2>
      {jobs.map((job, i) => (
        <article key={job.company} className="job">
          <header className="job-head">
            <h3>{job.company}</h3>
            <p>{job.role}</p>
          </header>
          <div className={`slip${i === 0 ? " torn-top" : ""}${i === jobs.length - 1 ? " torn-bottom" : ""}`}>
            <p className="slip-meta">
              <span>{job.period}</span>
              <span>{job.place}</span>
            </p>
            <ol>
              {job.items.map((item) => (
                <li key={item.title} className="line-item">
                  <h4>{item.title}</h4>
                  {item.amount && <span className="amount">{item.amount}</span>}
                  <p>{item.detail}</p>
                </li>
              ))}
            </ol>
            <p className="slip-uses">{job.uses.join(", ")}</p>
            {i === jobs.length - 1 && <Barcode text="Aaditya Mohan" />}
          </div>
        </article>
      ))}
    </section>
  );
}
