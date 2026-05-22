import type { Metadata } from "next";
import { projects } from "@/lib/projects";
import ProjectCard from "@/components/ProjectCard";

export const metadata: Metadata = { title: "Projects" };

export default function ProjectsPage() {
  return (
    <div style={{ paddingTop: 64 }}>
      <section style={{ padding: "80px 5vw 100px" }}>
        <div style={{ maxWidth: 900, margin: "0 auto" }}>
          <p className="section-label">Work</p>
          <h1 className="font-display" style={{ fontSize: "clamp(36px, 4vw, 60px)", lineHeight: 1.06, color: "var(--ink)", marginBottom: 16 }}>
            Things I&apos;ve <em className="gradient-text" style={{ fontStyle: "italic" }}>built</em>.
          </h1>
          <p style={{ fontSize: 16, fontWeight: 300, lineHeight: 1.75, color: "var(--ink-mid)", maxWidth: 480, marginBottom: 64 }}>
            A selection of projects — software, tools, and experiments.
          </p>
          <div className="reveal" style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            {projects.map((project) => (
              <ProjectCard key={project.slug} project={project} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
