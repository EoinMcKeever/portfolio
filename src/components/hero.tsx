import Link from "next/link";
import { ArrowUpRight, BrainCircuit, Cloud, CodeXml, Database, Download } from "lucide-react";
import { capabilities, profile } from "@/data/profile";

export const icons = [CodeXml, Database, BrainCircuit, Cloud];

export function Hero() {
  return (
    <section aria-labelledby="name" className="hero">
      <div className="panorama" aria-hidden="true" />
      <div className="wrap hero-frame">
        <div className="intro">
          <p className="eyebrow">
            Software engineering <span>/</span> Data <span>/</span> AI
          </p>
          <h1 id="name">
            Eoin
            <br />
            Mc Keever<span className="stop">.</span>
          </h1>
          <p className="lead">
            I build backend services, data pipelines and the infrastructure that runs them.
          </p>
          <div className="actions">
            <Link href="/projects" className="button primary">
              Explore projects
              <ArrowUpRight />
            </Link>
            <a href={profile.cv} className="button secondary" download>
              <Download />
              Download CV
            </a>
          </div>
        </div>
        <div className="callouts" aria-hidden="true">
          {capabilities.map((c) => (
            <div key={c.id} className={c.id + " callout"}>
              <b>{c.short}</b>
              <span>{c.tools}</span>
              <i />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Capabilities() {
  return (
    <section aria-label="Areas of expertise" className="wrap fields">
      {capabilities.map(({ id, name, tools }, index) => {
        const Icon = icons[index];
        return (
          <Link key={id} href={"/about#" + id}>
            <Icon />
            <div>
              <h2>{name}</h2>
              <p>{tools}</p>
            </div>
          </Link>
        );
      })}
    </section>
  );
}
