import { PipelineFlow } from "./pipeline";

export function Architecture() {
  return (
    <figure className="architecture">
      <PipelineFlow full />
      <figcaption>
        After Coolify finishes, the workflow checks the running API against the original commit.
      </figcaption>
    </figure>
  );
}
export function Results() {
  return (
    <figure className="results">
      <table>
        <caption>Coolify deployment results</caption>
        <thead>
          <tr>
            <th scope="col">Application</th>
            <th scope="col">Version</th>
            <th scope="col">Revision</th>
          </tr>
        </thead>
        <tbody>
          {[
            ["First app", "1.0.2", "885f95f"],
            ["Second app", "1.0.2", "885f95f"],
            ["Second app update", "1.0.3", "6fe6e27"],
          ].map(([app, version, rev]) => (
            <tr key={app}>
              <th scope="row">{app}</th>
              <td>{version}</td>
              <td>
                <code>{rev}</code>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <figcaption>All three deployments passed the health and revision checks.</figcaption>
    </figure>
  );
}
