import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { roles, formatMonth } from "@/data/experience";
import { Tags } from "./layout";

export function Employment({ summary = false }: { summary?: boolean }) {
  return (
    <ol className={"timeline" + (summary ? " compact" : "")}>
      {roles.map((role) => (
        <li key={role.id} id={role.id}>
          <p className="date">
            <time dateTime={role.start}>{formatMonth(role.start)}</time> –{" "}
            <time dateTime={role.end ?? undefined}>{formatMonth(role.end)}</time>
          </p>
          <div className="job">
            <h3>{role.company}</h3>
            <p>{role.title}</p>
          </div>
          {summary ? (
            <Link
              href={"/experience#" + role.id}
              className="icon"
              aria-label={"Read about my work at " + role.company}
            >
              <ArrowUpRight />
            </Link>
          ) : (
            <div className="job-body">
              <p>{role.overview}</p>
              <ul>
                {role.work.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <Tags items={role.tools} />
            </div>
          )}
        </li>
      ))}
    </ol>
  );
}
