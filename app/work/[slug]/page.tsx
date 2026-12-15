import { notFound } from "next/navigation";
import { projects } from "../../data/projects";
import { CaseStudy } from "../CaseStudy";

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

export default async function Study({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const index = projects.findIndex(project => project.slug === slug);
  if (index < 0) notFound();
  return (
    <CaseStudy
      project={projects[index]}
      previous={projects[index - 1]}
      next={projects[index + 1]}
    />
  );
}
