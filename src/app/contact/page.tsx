import { ArrowUpRight, Github, Linkedin } from "lucide-react";
import { PageIntro } from "@/components/layout";
import { Draft, ContactForm } from "@/components/contact";
import { getDeliveryConfig } from "@/lib/delivery";
import { profile } from "@/data/profile";
export const metadata = {
  title: "Contact",
  description:
    "Contact Eoin Mc Keever about software roles, technical questions and project collaborations.",
};
export default function Contact() {
  return (
    <>
      <PageIntro
        art="ridge"
        label="04 / Contact"
        title={
          <>
            Let’s get
            <br />
            in <span className="accent">touch</span>
          </>
        }
        description="Based in Ireland. I’m interested in software and data roles, technical collaborations and questions about my work."
      />
      <div className="wrap block-space contact-grid">
        {getDeliveryConfig() ? <ContactForm /> : <Draft />}
        <section className="channels">
          <h2>
            Find me online<span className="stop">.</span>
          </h2>
          <p>LinkedIn is the best place to reach me directly.</p>
          <a href={profile.linkedin}>
            <Linkedin />
            <div>
              <strong>LinkedIn</strong>
              <small>Message Eoin Mc Keever</small>
            </div>
            <ArrowUpRight />
          </a>
          <a href={profile.github}>
            <Github />
            <div>
              <strong>GitHub</strong>
              <small>Explore my repositories</small>
            </div>
            <ArrowUpRight />
          </a>
        </section>
      </div>
    </>
  );
}
