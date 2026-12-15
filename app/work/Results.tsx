import type { Project } from "../data/projects";

export function Results({ results, benchmarks }: Pick<Project, "results" | "benchmarks">) {
  if (benchmarks?.length) return benchmarks.map(({ title, columns, rows, note }) => (
    <figure key={title} className="benchmark">
      <h3>{title}</h3>
      <table aria-label={title}>
        <thead><tr>{columns.map(column => <th key={column} scope="col">{column}</th>)}</tr></thead>
        <tbody>
          {rows.map(([label, first, second]) => (
            <tr key={label}>
              <th scope="row">{label}</th><td>{first}</td><td>{second}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <figcaption>{note}</figcaption>
    </figure>
  ));
  if (!results?.length) return <p>Quantitative results have not been provided.</p>;

  return results.map(({ metric, unit, baseline, proposed }) => {
    const min = Math.min(0, baseline.value, proposed.value);
    const span = Math.max(0, baseline.value, proposed.value) - min || 1;
    return (
      <figure key={metric}>
        <figcaption>{metric}</figcaption>
        <div className="kpi">{proposed.value}{unit} <small>Proposed</small></div>
        <table aria-label={metric}>
          <thead><tr><th>Method</th><th>Model or system</th><th>Value</th></tr></thead>
          <tbody>
            {[baseline, proposed].map(({ method, value }, i) => (
              <tr key={i}>
                <th scope="row">{i ? "Proposed" : "Baseline"}</th>
                <td>{method}</td>
                <td>
                  {value}{unit}
                  <div className="track" aria-hidden="true">
                    <div style={{
                      marginLeft: ((Math.min(0, value) - min) / span * 100) + "%",
                      width: (Math.abs(value) / span * 100) + "%",
                      background: i ? "var(--blue)" : "var(--muted)"
                    }} />
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </figure>
    );
  });
}
