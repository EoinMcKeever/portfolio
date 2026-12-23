import Link from "next/link";
import { ArrowUpRight, GraduationCap, FileText } from "lucide-react";
import { PageIntro, Invitation } from "@/components/layout";
import { icons } from "@/components/hero";
import { profile, capabilities, education } from "@/data/profile";
export const metadata = {
  title: "About",
  description:
    "My path from backend engineering and network administration to data analytics, with examples from my work and education.",
};
export default function About() {
  return (
    <>
      <div className="profile-page">
        <PageIntro
          label="01 / About"
          title={
            <>
              The engineer
              <br />
              behind the <span className="accent">work</span>
            </>
          }
          description="I’m Eoin, a software engineer based in Ireland. I’ve worked on transaction reporting, subscription payments and the networks people use every day."
        >
          <div className="actions">
            <Link href="/experience" className="button primary">
              View experience
              <ArrowUpRight />
            </Link>
            <a href={profile.cv} className="button secondary">
              <FileText />
              Open CV
            </a>
          </div>
        </PageIntro>
        <section className="wrap split block-space">
          <div>
            <p className="eyebrow">My approach</p>
            <h2>
              Start with the
              <br />
              people using it<span className="stop">.</span>
            </h2>
          </div>
          <div className="prose">
            <p>
              My career began in enterprise software at Morgan Stanley, where I worked on Java and
              SQL for financial transaction reporting. I then spent over two years at EasyAccrue,
              developing Python and React features for an accounting SaaS platform and integrating
              subscription payments with Stripe.
            </p>
            <p>
              When I replaced a Microsoft Access application at Acumis, writing the software was
              only part of the job. I had to understand how staff used the old system, move their
              data and show them how to work with the replacement.
            </p>
            <p>
              That experience shapes how I build software today. I want to know who will run it,
              what happens when it fails and how someone will know the fix worked.
            </p>
          </div>
        </section>
        <section className="tint">
          <div className="wrap block-space">
            <p className="eyebrow">Capabilities</p>
            <h2>
              What I work <span className="accent">with.</span>
            </h2>
            <div className="evidence">
              {capabilities.map((skill, index) => {
                const Icon = icons[index];
                return (
                  <article key={skill.id} id={skill.id}>
                    <Icon />
                    <h3>{skill.name}</h3>
                    <p>{skill.body}</p>
                    <Link className="text-link" href={skill.href}>
                      {skill.evidence}
                      <ArrowUpRight />
                    </Link>
                  </article>
                );
              })}
            </div>
          </div>
        </section>
        <section id="education" className="wrap split block-space">
          <div>
            <p className="eyebrow">Qualifications</p>
            <h2>
              Education<span className="stop">.</span>
            </h2>
          </div>
          <ul className="degrees">
            {education.map((item) => (
              <li key={item.degree}>
                <GraduationCap />
                <div>
                  <h3>{item.degree}</h3>
                  <p>{item.institution}</p>
                  <p>{item.area}</p>
                </div>
              </li>
            ))}
          </ul>
        </section>
      </div>
      <Invitation />
    </>
  );
}
