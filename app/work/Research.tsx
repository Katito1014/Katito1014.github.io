import Image from "next/image";
import type { Project } from "../data/projects";

export function ConflictDiagram({ example }: { example: NonNullable<Project["example"]> }) {
  const positions = [[200, 42], [78, 202], [322, 202]];
  return (
    <figure className="pairwise">
      <div className="label">Illustrative example</div>
      <svg viewBox="0 0 400 252" role="img" aria-label={example.map(p => p.name + " predicts " + p.prediction).join(", ")}>
        {[[0,1],[0,2],[1,2]].map(([i,j]) => {
          const [x1,y1] = positions[i];
          const [x2,y2] = positions[j];
          const match = example[i].prediction === example[j].prediction;
          return (
            <g key={i + "-" + j}>
              <line {...{x1,y1,x2,y2}} stroke="var(--blue)" strokeWidth="2" strokeDasharray={match ? undefined : "5 4"} />
              <g transform={`translate(${(x1+x2)/2} ${(y1+y2)/2})`}>
                <rect x="-38" y="-12" width="76" height="24" fill="var(--paper)" />
                <text y="5" fill="var(--blue)" fontSize="14">{match ? "Agree" : "Disagree"}</text>
              </g>
            </g>
          );
        })}
        {example.map(({ name, prediction }, i) => (
          <g key={name} transform={`translate(${positions[i].join(" ")})`}>
            <rect x="-60" y="-32" width="120" height="64" rx="6" fill="var(--grid)" stroke="var(--blue)" />
            <text y="-6" fontSize="14" fill="var(--blue)">{name}</text>
            <text y="17" fontWeight="550" fill="var(--ink)">{prediction}</text>
          </g>
        ))}
      </svg>
      <figcaption>Hypothetical predictions for one utterance. Lines compare the top emotion labels only. The model compares full distributions for each pair.</figcaption>
    </figure>
  );
}

export function Evaluation({ data }: { data: NonNullable<Project["evaluation"]> }) {
  const { ablation, caseStudy } = data;
  const limit = Math.max(1, ...data.gains.map(g => Math.ceil(g.points)));
  return <>
    <p>{data.protocol}</p>
    <figure className="gains">
      <h3>{data.title}</h3>
      {data.gains.map(({ dataset, points }) => (
        <div key={dataset}>
          <span>{dataset}</span>
          <div className="track" aria-hidden="true">
            <div style={{ width: (points / limit * 100) + "%" }} />
          </div>
          <span>+{points.toFixed(2)} pp</span>
        </div>
      ))}
      <figcaption>{data.caption}</figcaption>
    </figure>
    {ablation && (
      <figure className="ablation">
        <h3>Ablation Study</h3>
        <table>
          <caption>{ablation.caption}</caption>
          <thead><tr><th>Configuration</th><th>IEMOCAP</th><th>MELD</th></tr></thead>
          <tbody>
            {ablation.rows.map(([name, first, second]) => (
              <tr key={name}>
                <th scope="row">{name}</th>
                <td>{first.toFixed(2)}</td><td>{second.toFixed(2)}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <figcaption>
          {ablation.finding}
          <span className="source">DBF method · {ablation.reference.citation}{" "}
            <a href={ablation.reference.url}><cite>{ablation.reference.title}</cite></a>
          </span>
        </figcaption>
      </figure>
    )}
    {caseStudy && (
      <figure className="gains example-result">
        <h3>Qualitative Case Study</h3>
        <div className="case-frame">
          <Image {...caseStudy.photo} alt={caseStudy.photo.alt} unoptimized />
          <div>
            <div className="label">{caseStudy.title}</div>
            <p>{caseStudy.observation}</p>
          </div>
        </div>
        <h4 className="label mt-6">Normalized discount factors</h4>
        {caseStudy.factors.map(([name, factor]) => (
          <div key={name}>
            <span>{name}</span>
            <div className="track" aria-hidden="true">
              <div style={{ width: (factor * 100) + "%" }} />
            </div>
            <span>{factor.toFixed(4)}</span>
          </div>
        ))}
        <dl>
          <div><dt>Baseline</dt><dd>{caseStudy.baseline}</dd></div>
          <div><dt>With plug-in</dt><dd>{caseStudy.proposed}</dd></div>
          <div><dt>Ground truth</dt><dd>{caseStudy.truth}</dd></div>
        </dl>
        <figcaption>{caseStudy.finding}</figcaption>
      </figure>
    )}
    <dl className="pending">
      {data.pending.map(item => <div key={item}><dt>{item}</dt><dd>Placeholder</dd></div>)}
    </dl>
  </>;
}
