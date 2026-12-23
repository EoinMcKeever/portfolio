import { Github, ArrowDown } from "lucide-react";
import { getFeatured, projects } from "@/data/projects";
import { profile } from "@/data/profile";
import { PageIntro, Invitation } from "@/components/layout";
import { Gallery } from "@/components/gallery";
import { Showcase } from "@/components/pipeline";
export const metadata = {
  title: "Projects",
  description:
    "Explore my automated CI/CD pipeline, from GitHub Actions and Docker to a verified Coolify deployment.",
};
export default function Projects() {
  return (
    <>
      <PageIntro
        art="strata"
        label="03 / Projects"
        title={
          <>
            Selected
            <br />
            <span className="accent">engineering work</span>
          </>
        }
        description="A closer look at the systems I build, the decisions behind them and what happened when I tested them."
      >
        <div className="actions">
          <a className="button primary" href="#featured">
            Featured project
            <ArrowDown />
          </a>
          <a href={profile.github} className="button secondary">
            <Github />
            GitHub profile
          </a>
        </div>
      </PageIntro>
      <div className="wrap block-space">
        <div id="featured">
          <Showcase project={getFeatured()} />
        </div>
        {projects.length > 1 && <Gallery items={projects} />}
      </div>
      <Invitation />
    </>
  );
}
