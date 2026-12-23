import Link from "next/link";
import {
  ArrowUpRight,
  Box,
  Check,
  CircleCheck,
  CodeXml,
  GitBranch,
  GitCommitHorizontal,
  Github,
  Layers3,
  PackageCheck,
  Server,
  Workflow,
} from "lucide-react";
import { type Project } from "@/data/projects";
import { Tags } from "./layout";

const stages = [
  { label: "Push", name: "GitHub", Icon: Github },
  { label: "Test", name: "Actions", Icon: Workflow },
  { label: "Publish", name: "GHCR", Icon: Box },
  { label: "Deploy", name: "Coolify", Icon: Server },
];

export function PipelineFlow({ full = false }: { full?: boolean }) {
  return (
    <ol className={"flow" + (full ? " detailed" : "")}>
      {stages.map(({ label, name, Icon }) => (
        <li key={name}>
          <div>
            <Icon />
          </div>
          <b>{label}</b>
          {full && <span>{name}</span>}
        </li>
      ))}
    </ol>
  );
}

// This is an illustration of the documented lab run, never live telemetry.
export function ConsoleArt() {
  return (
    <div className="console-art" aria-hidden="true">
      <div className="terminal-frame">
        <div className="terminal-top">
          <i />
          <i />
          <i />
          <span>
            <GitBranch />
            git-push-cd-pipeline
          </span>
        </div>
        <div className="terminal-inner">
          <div className="side">
            <Workflow />
            <CodeXml />
            <Layers3 />
            <PackageCheck />
          </div>
          <div className="run">
            <div className="run-title">
              Deployment pipeline
              <CircleCheck />
            </div>
            <PipelineFlow />
            <div className="run-meta">
              <div>
                <span>Revision</span>
                <strong>
                  <GitCommitHorizontal />
                  885f95f
                </strong>
              </div>
              <div>
                <span>Lab deployments</span>
                <strong>3 verified</strong>
              </div>
              <div>
                <span>Host restart</span>
                <strong>
                  <Check />
                  Passed
                </strong>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function Showcase({ project }: { project: Project }) {
  return (
    <article className="showcase">
      <ConsoleArt />
      <div className="feature-copy">
        <p className="project-label">
          Featured project <span>{project.status}</span>
        </p>
        <h2>{project.title}</h2>
        <p>{project.summary}</p>
        <Tags items={project.stack} />
        <div className="actions">
          <Link className="button primary" href={"/projects/" + project.slug}>
            View case study
            <ArrowUpRight />
          </Link>
          <a href={project.source} className="button secondary">
            <Github />
            Source code
          </a>
        </div>
      </div>
    </article>
  );
}
