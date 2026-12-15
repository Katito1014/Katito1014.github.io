import { profile as p } from "./data/profile";

export function Tags({items}:{items:string[]}){
 return <div className="flex flex-wrap gap-2">{items.map(t=><span className="tag" key={t}>{t}</span>)}</div>
}

type Entry = { title: string; dates: string; organization: string; detail?: string };

function History({ heading, entries }: { heading: string; entries: Entry[] }) {
  return <div className="row">
    <h2>{heading}</h2>
    <div className="grid gap-6">
      {entries.map(item => <div className="entry" key={item.title}>
        <div className="entry-date">{item.dates}</div>
        <h3>{item.title}</h3>
        <p>{item.organization}</p>
        {item.detail && <p>{item.detail}</p>}
      </div>)}
    </div>
  </div>;
}

export function Background({ detailed = false }: { detailed?: boolean }) {
  return <section id="about">
    <History heading="Research Experience" entries={p.experience} />
    <History heading="Education" entries={p.education} />
    <div className="row">
      <h2>Technical Skills</h2>
      <dl className="grid gap-4">
        {Object.entries(p.skills).map(([group, skills]) => (
          <div key={group}>
            <dt className="font-medium">{group}</dt>
            <dd>{skills.join(", ")}</dd>
          </div>
        ))}
      </dl>
    </div>
    {detailed && <>
      <History heading="Additional Experience" entries={p.additional} />
      <div className="row"><h2>Languages</h2><div>{p.languages.map(line => <p key={line}>{line}</p>)}</div></div>
    </>}
  </section>;
}
