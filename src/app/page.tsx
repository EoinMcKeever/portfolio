import { origin } from "@/lib/site";
import { profile } from "@/data/profile";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Hero, Capabilities } from "@/components/hero";
import { Showcase } from "@/components/pipeline";
import { Employment } from "@/components/experience";
import { Invitation } from "@/components/layout";
import { getFeatured } from "@/data/projects";

export default function Home() {
  return (
    <>
      {origin && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Person",
              name: profile.name,
              url: origin,
              jobTitle: profile.role,
              sameAs: [profile.github, profile.linkedin],
            }).replaceAll("<", "\\u003c"),
          }}
        />
      )}
      <Hero />
      <Capabilities />
      <section className="wrap work block-space">
        <div className="section-lead">
          <div>
            <p className="eyebrow">01 / Selected work</p>
            <h2>
              From commit <br />
              to deployment<span className="stop">.</span>
            </h2>
          </div>
          <div>
            <p>
              How I built and tested a delivery pipeline for applications running on a separate
              machine.
            </p>
            <Link className="text-link" href="/projects">
              Explore my work
              <ArrowUpRight />
            </Link>
          </div>
        </div>
        <Showcase project={getFeatured()} />
      </section>
      <section className="wrap history block-space">
        <div>
          <p className="eyebrow">02 / Experience</p>
          <h2>
            Software and
            <br />
            infrastructure<span className="stop">.</span>
          </h2>
          <Link href="/experience" className="text-link">
            View experience
            <ArrowUpRight />
          </Link>
        </div>
        <Employment summary />
      </section>
      <Invitation />
    </>
  );
}
