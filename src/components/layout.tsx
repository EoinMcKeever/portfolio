import Link from "next/link";
import { ArrowUpRight, Download, Github, Linkedin } from "lucide-react";
import { profile } from "@/data/profile";

export function Footer() {
  return (
    <footer>
      <div className="wrap foot-inner">
        <Link href="/" className="wordmark" aria-label="EMK. Back to homepage">
          EMK<span>.</span>
        </Link>
        <span>
          © {new Date().getFullYear()} {profile.name}
        </span>
        <nav aria-label="Footer">
          <a href={profile.github}>
            <Github />
            GitHub
          </a>
          <a href={profile.linkedin}>
            <Linkedin />
            LinkedIn
          </a>
          <Link href="/contact">Contact</Link>
          <a href={profile.cv} download>
            <Download />
            CV
          </a>
          <Link href="/privacy">Privacy</Link>
        </nav>
      </div>
    </footer>
  );
}

export function Invitation() {
  return (
    <section className="invite">
      <div className="wrap invite-body">
        <h2>
          Let’s talk<span className="accent">.</span>
        </h2>
        <p>Have an engineering role in mind or a question about my work?</p>
        <Link className="button primary" href="/contact">
          Get in touch
          <ArrowUpRight />
        </Link>
      </div>
    </section>
  );
}

export function Tags({ items }: { items: readonly string[] }) {
  return (
    <ul className="tags">
      {items.map((text) => (
        <li key={text}>{text}</li>
      ))}
    </ul>
  );
}

export function PageIntro({
  label,
  title,
  description,
  art = "prism",
  children,
}: {
  label: string;
  title: React.ReactNode;
  description: string;
  art?: "prism" | "strata" | "ridge";
  children?: React.ReactNode;
}) {
  return (
    <section className="subhero" data-art={art}>
      <div className="landscape" aria-hidden="true" />
      <div className="wrap">
        <p className="eyebrow">{label}</p>
        <h1>
          {title}
          <span className="accent">.</span>
        </h1>
        <p className="lead">{description}</p>
        {children}
      </div>
    </section>
  );
}
