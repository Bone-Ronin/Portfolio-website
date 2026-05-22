import { projects } from "@/lib/projects";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Link from "next/link";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  return { title: project?.title };
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) notFound();

  return (
    <div style={{ paddingTop: 64 }}>
      <section style={{ padding: "80px 5vw 100px" }}>
        <div style={{ maxWidth: 720, margin: "0 auto" }}>
          <Link href="/projects" style={{ fontSize: 13, color: "var(--ink-mute)", textDecoration: "none", display: "inline-block", marginBottom: 48 }}>
            ← Projects
          </Link>
          <p className="section-label">Project</p>
          <h1 className="font-display" style={{ fontSize: "clamp(32px, 4vw, 56px)", lineHeight: 1.06, color: "var(--ink)", marginBottom: 16 }}>
            {project.title}
          </h1>
          <p style={{ fontSize: 18, fontWeight: 300, lineHeight: 1.72, color: "var(--ink-mid)", marginBottom: 32 }}>
            {project.description}
          </p>
          {project.tags.length > 0 && (
            <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginBottom: 40 }}>
              {project.tags.map((tag) => (
                <span key={tag} style={{ padding: "4px 12px", borderRadius: 100, fontSize: 12, fontWeight: 500, background: "var(--sky-pale)", color: "var(--ink-mid)", border: "1px solid var(--border)" }}>
                  {tag}
                </span>
              ))}
            </div>
          )}
          <div style={{ display: "flex", gap: 16 }}>
            {project.github && (
              <a href={project.github} target="_blank" rel="noopener noreferrer" className="btn btn-primary">GitHub →</a>
            )}
            {project.url && (
              <a href={project.url} target="_blank" rel="noopener noreferrer" className="btn btn-outline">Live site →</a>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
