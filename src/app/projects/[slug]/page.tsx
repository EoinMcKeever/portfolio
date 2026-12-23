import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, Github } from "lucide-react";
import { lookup, projects } from "@/data/projects";
import { Architecture, Results } from "@/components/study";
import { Invitation, Tags } from "@/components/layout";
import Pipeline from "@/content/projects/git-push-cd-pipeline.mdx";

const studies = new Map([
  [
    "git-push-cd-pipeline",
    {
      Body: Pipeline,
      sections: [
        ["problem", "The problem"],
        ["architecture", "Architecture"],
        ["tradeoffs", "Key decisions"],
        ["evidence", "Lab results"],
        ["limits", "Limitations"],
      ],
      release: "https://github.com/EoinMcKeever/git-push-cd-pipeline/actions/runs/50890877419",
    },
  ],
]);
type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export function generateStaticParams() {
  return projects.map(({ slug }) => {
    if (!studies.has(slug)) throw Error("Missing published case study for " + slug);
    return { slug };
  });
}
export async function generateMetadata({ params }: Props) {
  const project = lookup((await params).slug);
  if (!project) notFound();
  return { title: project.title, description: project.summary };
}
export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const project = lookup(slug);
  const study = studies.get(slug);
  if (!project || !study) notFound();
  const { Body, sections, release } = study;
  const contents = (
    <nav aria-label="Case study contents">
      {sections.map(([key, text], i) => (
        <a key={key} href={"#" + key}>
          <span>0{i + 1}</span>
          {text}
        </a>
      ))}
    </nav>
  );
  return (
    <>
      <div className="case-head">
        <div className="wrap">
          <Link href="/projects" className="text-link">
            <ArrowLeft />
            Projects
          </Link>
          <h1>
            {project.title}
            <span className="stop">.</span>
          </h1>
          <p className="lead">{project.summary}</p>
          <Tags items={project.stack} />
          <div className="actions">
            <a className="button primary" href={project.source}>
              <Github />
              Source code
            </a>
            <a className="button secondary" href={release}>
              Release run
              <ArrowUpRight />
            </a>
          </div>
        </div>
      </div>
      <div className="wrap case-layout block-space">
        <aside className="toc">
          <div>
            <p className="toc-title">Case study</p>
            {contents}
          </div>
          <details>
            <summary>Case study contents</summary>
            {contents}
          </details>
        </aside>
        <article className="prose study">
          <Body components={{ Architecture, Results }} />
          <Link href="/projects" className="text-link">
            <ArrowLeft />
            All projects
          </Link>
        </article>
      </div>
      <Invitation />
    </>
  );
}
