"use client";
import Link from "next/link";
import { profile as p } from "../data/profile";
import { projects } from "../data/projects";
import { Background } from "../components";

export default function CV() {
  return <article className="resume">
    <button onClick={() => window.print()}>Print / Save PDF ↗</button>
    <h1>{p.name}</h1>
    <div className="label">{p.role}</div>
    <div className="resume-contact">
      <span>{p.location}</span>
      <a href={"mailto:" + p.contacts.Email}>{p.contacts.Email}</a>
      <a href={p.contacts.GitHub}>{p.contacts.GitHub.replace("https://", "")}</a>
    </div>
    <h2>Selected Work</h2>
    {projects.map(project => <div className="entry" key={project.slug}>
      <h3><Link href={`/work/${project.slug}/`}>{project.title} ↗</Link></h3>
      <p>{project.cvSummary ?? project.summary}</p>
    </div>)}
    <Background detailed />
  </article>;
}
