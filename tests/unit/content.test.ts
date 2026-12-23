import { describe, it, expect } from "vitest";
import { existsSync, readFileSync } from "node:fs";
import { projects, getFeatured, publishedProjects, filterProjects, lookup } from "@/data/projects";
import { profile, capabilities, navigation } from "@/data/profile";
import { roles, formatMonth } from "@/data/experience";
describe("published content", () => {
  const main = getFeatured();
  it("rejects malformed, duplicate and unsafe project metadata", () => {
    for (const key of [
      { slug: "../bad" },
      { source: "http://example.org" },
      { category: "Fake" },
      { stack: [] },
      { unexpected: 0 },
    ]) {
      expect(() => publishedProjects([{ ...main, ...key }])).toThrow();
    }
    expect(() => publishedProjects([main, main])).toThrow("Duplicate");
  });
  it("excludes drafts, generates pages from published slugs and handles missing records", () => {
    expect(publishedProjects([{ ...main, published: false }])).toHaveLength(0);
    expect(lookup(main.slug)).toEqual(main);
    expect(lookup("missing")).toBeUndefined();
    for (const p of projects)
      expect(
        readFileSync("src/content/projects/" + p.slug + ".mdx", "utf8").length,
      ).toBeGreaterThan(300);
  });
  it("supports category, technology, combination, reset and no results", () => {
    const data = publishedProjects([
      main,
      { ...main, slug: "example", category: "Software", stack: ["Python"] },
    ]);
    expect(filterProjects(data, "DevOps", "Docker")).toEqual([main]);
    expect(filterProjects(data, "Software", "Docker")).toHaveLength(0);
    expect(filterProjects(data, "", "Python")).toEqual([data[1]]);
    expect(filterProjects(data, "DevOps", "")).toEqual([main]);
    expect(filterProjects(data, "", "")).toEqual(data);
  });
  it("checks paths, evidence, unique IDs and employment order", () => {
    const pages = navigation.map((n) => n.href);
    for (const path of pages) expect(existsSync("src/app" + path + "/page.tsx")).toBe(true);
    for (const c of capabilities) {
      const [page, fragment] = c.href.split("#");
      if (page.startsWith("/projects/")) expect(lookup(page.split("/")[2])).toBeTruthy();
      else expect(pages).toContain(page);
      if (fragment) expect(["education", ...roles.map((r) => r.id)]).toContain(fragment);
    }
    const ids = [...roles, ...capabilities].map((x) => x.id);
    expect(new Set(ids).size).toBe(ids.length);
    expect(roles.map((r) => r.start)).toEqual(
      roles
        .map((r) => r.start)
        .sort()
        .reverse(),
    );
    expect(formatMonth(null)).toBe("Present");
    expect(formatMonth("2024-12")).toMatch(/Dec.*2024/);
  });
  it("includes EasyAccrue in the main employment timeline", () => {
    expect(roles.map((role) => role.id)).toEqual(["acumis", "easyaccrue", "morgan-stanley"]);
    expect(roles[1]).toMatchObject({
      title: "Full Stack Developer",
      start: "2022-08",
      end: "2024-09",
    });
  });
  it("ships both theme sizes and a real downloadable CV", () => {
    for (const mode of ["day", "night", "strata", "ridge"])
      for (const size of [860, 1672]) {
        const bytes = readFileSync("public/images/" + mode + "-" + size + ".webp");
        expect(bytes.subarray(8, 12).toString()).toBe("WEBP");
        expect(bytes.length).toBeLessThan(size === 860 ? 200000 : 500000);
      }
    expect(
      readFileSync("public" + profile.cv)
        .subarray(0, 5)
        .toString(),
    ).toBe("%PDF-");
  });
});
