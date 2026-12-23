import Link from "next/link";
import { getDeliveryConfig } from "@/lib/delivery";
import { profile } from "@/data/profile";
export const metadata = {
  title: "Privacy",
  description:
    "What is stored on your device, how enquiries are handled and which services you connect to.",
};
export default function Privacy() {
  return (
    <article className="wrap block-space privacy prose">
      <p className="eyebrow">Privacy</p>
      <h1>
        Your information<span className="stop">.</span>
      </h1>
      <p>This portfolio is maintained by Eoin Mc Keever in Ireland.</p>
      <h2>Browsing</h2>
      <p>
        Your browser stores your colour preference locally under <code>emk-theme</code>. Choose
        System in the theme menu to follow your device. Clear site data to remove the preference.
        Fonts and artwork are served with the site. This build has no advertising or analytics
        scripts.
      </p>
      <p>
        When you request a page, the web server receives technical information such as your IP
        address and the requested path. Hosting services may keep access and security logs.
      </p>
      <h2>Contact</h2>
      {getDeliveryConfig() ? (
        <>
          <p>
            If you submit an enquiry, the site sends your name, email, reason and message to me
            through Resend so I can reply. Vercel hosts the form. Upstash stores short-lived request
            counts using a keyed identifier derived from your network address to limit spam. These
            counters expire within 24 hours.
          </p>
          <p>
            I keep correspondence while handling the enquiry and delete it when it is no longer
            needed. Please avoid sharing sensitive information.
          </p>
        </>
      ) : (
        <p>
          The message box is a local draft. Copying it puts the text on your clipboard. The site
          does not send it to me. If you paste it into LinkedIn and send it there, LinkedIn
          processes the message under its own privacy policy.
        </p>
      )}
      <h2>External sites and questions</h2>
      <p>
        GitHub and LinkedIn have their own data practices. For a privacy question or a request to
        access, correct or delete your information,{" "}
        <a href={profile.linkedin}>contact me on LinkedIn</a>.
      </p>
      <Link className="text-link" href="/">
        Return home
      </Link>
    </article>
  );
}
