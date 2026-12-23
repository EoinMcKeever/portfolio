import { it, expect } from "vitest";
import { publicOrigin } from "@/lib/site";

it("only indexes production when the canonical HTTPS origin has been set", () => {
  const valid = "https://portfolio.example.org";
  expect(publicOrigin("production", valid)).toBe(valid);
  expect(publicOrigin("preview", valid)).toBeNull();
  for (const value of [
    undefined,
    "",
    "http://portfolio.example.org",
    valid + "/about",
    "example.org",
  ])
    expect(publicOrigin("production", value)).toBeNull();
});
