"use client";

import type { Project } from "@/lib/projects";
import Link from "next/link";

export default function ProjectCard({ project }: { project: Project }) {
  return (
    <Link
      href={`/projects/${project.slug}`}
      className="card-accent"
      style={{
        display: "block",
        padding: "32px 28px",
        background: "#fff",
        border: "1px solid var(--border)",
        borderRadius: 16,
        textDecoration: "none",
        transition: "box-shadow 0.25s, transform 0.25s",
      }}
      onMouseEnter={(e) => {
        (e.currentTarget as HTMLElement).style.boxShadow = "0 8px 40px rgba(14,165,233,0.10)";
        (e.currentTarget as HTMLElement).style.transform = "translateY(-2px)";
      }}
      onMouseLeave={(e) => {
        (e.currentTarget as HTMLElement).style.boxShadow = "none";
        (e.currentTarget as HTMLElement).style.transform = "none";
      }}
    >
      <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 16 }}>
        <div>
          <h3 className="font-display" style={{ fontSize: 20, color: "var(--ink)", marginBottom: 8 }}>
            {project.title}
          </h3>
          <p style={{ fontSize: 14, fontWeight: 300, lineHeight: 1.7, color: "var(--ink-mid)" }}>
            {project.description}
          </p>
          {project.tags.length > 0 && (
            <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginTop: 14 }}>
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  style={{
                    padding: "3px 10px",
                    borderRadius: 100,
                    fontSize: 11,
                    fontWeight: 500,
                    background: "var(--sky-pale)",
                    color: "var(--ink-mid)",
                    border: "1px solid var(--border)",
                  }}
                >
                  {tag}
                </span>
              ))}
            </div>
          )}
        </div>
        <span style={{ color: "var(--sky)", flexShrink: 0, fontSize: 18 }}>→</span>
      </div>
    </Link>
  );
}
