"use client";
import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { type Project, filterProjects } from "@/data/projects";
export function Gallery({ items }: { items: Project[] }) {
  const [category, setCategory] = useState("");
  const [tech, setTech] = useState("");
  const visible = filterProjects(items, category, tech);
  return (
    <section className="gallery">
      <h2>
        All projects<span className="stop">.</span>
      </h2>
      <div className="actions">
        <label>
          Category
          <select value={category} onChange={(e) => setCategory(e.target.value)}>
            <option value="">All categories</option>
            {Array.from(new Set(items.map((p) => p.category))).map((c) => (
              <option key={c}>{c}</option>
            ))}
          </select>
        </label>
        <label>
          Technology
          <select value={tech} onChange={(e) => setTech(e.target.value)}>
            <option value="">All technologies</option>
            {Array.from(new Set(items.flatMap((p) => p.stack))).map((t) => (
              <option key={t}>{t}</option>
            ))}
          </select>
        </label>
        <button
          className="text-link"
          onClick={() => {
            setCategory("");
            setTech("");
          }}
        >
          Reset filters
        </button>
      </div>
      <p role="status">
        {visible.length
          ? visible.length + " matching " + (visible.length === 1 ? "project" : "projects")
          : "No projects match these filters."}
      </p>
      {visible.map((p) => (
        <article key={p.slug}>
          <p className="eyebrow">
            {p.category} / {p.status}
          </p>
          <h3>{p.title}</h3>
          <p>{p.summary}</p>
          <Link className="text-link" href={"/projects/" + p.slug}>
            Read case study
            <ArrowUpRight />
          </Link>
        </article>
      ))}
    </section>
  );
}
