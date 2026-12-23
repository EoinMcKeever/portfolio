import Link from "next/link";
import { PageIntro } from "@/components/layout";
export const metadata = { title: "Page not found" };
export default function Missing() {
  return (
    <PageIntro
      label="404 / Page not found"
      title={<>This page is missing</>}
      description="The link may have changed. You can still browse my work or return home."
    >
      <div className="actions">
        <Link className="button primary" href="/">
          Back home
        </Link>
        <Link href="/projects" className="button secondary">
          Browse projects
        </Link>
      </div>
    </PageIntro>
  );
}
