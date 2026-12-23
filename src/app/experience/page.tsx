import Link from "next/link";
import { ArrowUpRight, Download } from "lucide-react";
import { PageIntro, Invitation } from "@/components/layout";
import { Employment } from "@/components/experience";
import { profile } from "@/data/profile";
export const metadata = {
  title: "Experience",
  description:
    "Selected experience building and supporting software at Acumis Technology, Morgan Stanley and EasyAccrue.",
};
export default function Experience() {
  return (
    <>
      <div className="profile-page">
        <PageIntro
          art="ridge"
          label="02 / Experience"
          title={
            <>
              Experience
              <br />
              in <span className="accent">practice</span>
            </>
          }
          description="From mapping financial transactions in Java to migrating a company’s email, I’ve worked on both sides of a software deployment."
        >
          <div className="actions">
            <a href={profile.cv} download className="button primary">
              <Download />
              Download CV
            </a>
            <Link href="/projects" className="button secondary">
              View projects
              <ArrowUpRight />
            </Link>
          </div>
        </PageIntro>
        <section className="wrap block-space jobs">
          <h2 className="eyebrow">Selected employment</h2>
          <Employment />
        </section>
      </div>
      <Invitation />
    </>
  );
}
