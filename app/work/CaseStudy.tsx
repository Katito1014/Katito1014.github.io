import Link from "next/link";
import type { Project } from "../data/projects";
import { Figure } from "./Figure";
import { Results } from "./Results";
import { ConflictDiagram, Evaluation } from "./Research";
import "./study.css";

function Approach({ project: p }: { project: Project }) {
  return <>
    {p.pipeline?.length ? (
      <ol>{p.pipeline.map(step => <li key={step}>{step}</li>)}</ol>
    ) : !p.decisions?.length && <p>Architecture and pipeline details have not been provided.</p>}
    {p.figures?.length
      ? p.figures.map(figure => <Figure key={figure.src} figure={figure} />)
      : <div className="placeholder">Research figure placeholder</div>}
    {!!p.decisions?.length && (
      <ol className="methods">
        {p.decisions.map(({ choice, motivation }) => (
          <li key={choice}><h3>{choice}</h3><p>{motivation}</p></li>
        ))}
      </ol>
    )}
    {p.equations?.map(({ expression, description }) => (
      <figure key={expression}>
        <div role="math" className="equation">{expression}</div>
        <figcaption>{description}</figcaption>
      </figure>
    ))}
  </>;
}

type Props = { project: Project; previous?: Project; next?: Project };

export function CaseStudy({ project: p, previous, next }: Props) {
  const stack = Object.entries(p.stack ?? {});
  const facts = {
    Organization: p.organization,
    Period: p.period,
    Role: p.role,
    "Technical stack": stack.flatMap(([, items]) => items).join(", ")
  };
  const sections = [
    {
      id: "overview", title: "Project Overview",
      body: <><p>{p.context}</p>
        {p.problem && <><h3 className="mt-8">Research Problem</h3><p>{p.problem}</p></>}
        {p.example && <ConflictDiagram example={p.example} />}
        <blockquote>{p.question}</blockquote></>
    },
    {
      id: "contributions", title: p.contributionTitle ?? "Key Contributions",
      body: p.contributions?.length ? (
        <ol>{p.contributions.map(item => (
          <li key={item.title}><h3>{item.title}</h3><p>{item.description}</p></li>
        ))}</ol>
      ) : <p>Individual contributions have not been documented.</p>
    },
    { id: "approach", title: "Technical Approach", body: <Approach project={p} /> },
    { id: "results", title: "Experimental Results", body: p.evaluation ? <Evaluation data={p.evaluation} /> : <Results results={p.results} benchmarks={p.benchmarks} /> },
    { id: "challenges", title: "Technical Challenges", body: <p>{p.challenge}</p> },
    {
      id: "stack", title: "Technical Stack",
      body: stack.length ? (
        <dl>{stack.map(([category, items]) => (
          <div key={category}><dt>{category}</dt><dd>{items.join(", ")}</dd></div>
        ))}</dl>
      ) : <p>Implementation tools have not been specified.</p>
    }
  ];

  return (
    <article className="study">
      <nav aria-label="Breadcrumb" className="crumb">
        <Link href="/">Home</Link> / <Link href="/#work">Selected Work</Link> / Case study
      </nav>
      <h1>{p.title}</h1>
      <p className="lead">{p.subtitle ?? p.summary}</p>
      <dl className="facts">
        {Object.entries(facts).map(([name, value]) => (
          <div key={name}><dt>{name}</dt><dd>{value || "Not specified"}</dd></div>
        ))}
      </dl>
      <div className="reading">
        <nav aria-label="Table of contents" className="study-toc">
          <div className="label">On this page</div>
          {sections.map(({ id, title }) => <a key={id} href={"#" + id}>{title}</a>)}
        </nav>
        <div className="min-w-0">
          {sections.map(({ id, title, body }) => (
            <section key={id} id={id}><h2>{title}</h2>{body}</section>
          ))}
        </div>
      </div>
      <nav aria-label="Project navigation" className="pager">
        {previous && <Link href={`/work/${previous.slug}/`}><span className="label">← Previous project</span>{previous.title}</Link>}
        <Link href="/">Back to homepage</Link>
        {next && <Link href={`/work/${next.slug}/`}><span className="label">Next project →</span>{next.title}</Link>}
      </nav>
    </article>
  );
}
