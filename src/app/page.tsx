import Link from "next/link";
import { projects } from "@/lib/projects";
import { posts } from "@/lib/posts";
import ProjectCard from "@/components/ProjectCard";
import PostCard from "@/components/PostCard";
import HexCanvas from "@/components/HexCanvas";

export default function Home() {
  const featuredProjects = projects.slice(0, 3);
  const recentPosts = posts.slice(0, 3);

  return (
    <>
      {/* ── Hero ── */}
      <section style={{ position: "relative", minHeight: "100vh", display: "flex", alignItems: "center", overflow: "hidden" }}>
        <HexCanvas />
        <div style={{ position: "relative", zIndex: 10, padding: "0 5vw", maxWidth: 680, paddingTop: 80 }}>
          <div className="eyebrow anim-1">
            <span className="eyebrow-dot" />
            Software Developer &amp; Writer
          </div>
          <h1
            className="font-display anim-2"
            style={{ fontSize: "clamp(42px, 5.5vw, 76px)", lineHeight: 1.06, color: "var(--ink)", marginBottom: 24 }}
          >
            Building things<br />
            <em className="gradient-text" style={{ fontStyle: "italic" }}>thoughtfully</em>.
          </h1>
          <p
            className="anim-3"
            style={{ fontSize: 18, fontWeight: 300, lineHeight: 1.72, color: "var(--ink-mid)", maxWidth: 480 }}
          >
            I build software and write about it. Currently focused on [your current focus].
          </p>
          <div className="anim-4" style={{ display: "flex", gap: 14, marginTop: 36, alignItems: "center" }}>
            <Link href="/projects" className="btn btn-primary btn-lg">View projects →</Link>
            <Link href="/writing" className="btn btn-outline btn-lg">Read writing</Link>
          </div>
        </div>
      </section>

      {/* ── Featured Projects ── */}
      <section style={{ padding: "100px 5vw", background: "#fff" }}>
        <div style={{ maxWidth: 900, margin: "0 auto" }}>
          <div className="reveal" style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 40 }}>
            <div>
              <p className="section-label">Projects</p>
              <h2 className="font-display" style={{ fontSize: "clamp(28px, 3vw, 44px)", lineHeight: 1.1, color: "var(--ink)" }}>
                Things I&apos;ve <em className="gradient-text" style={{ fontStyle: "italic" }}>built</em>.
              </h2>
            </div>
            <Link href="/projects" style={{ fontSize: 13, color: "var(--ink-mute)", textDecoration: "none" }}
              onMouseEnter={undefined}>
              All projects →
            </Link>
          </div>
          <div className="reveal" style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            {featuredProjects.map((project) => (
              <ProjectCard key={project.slug} project={project} />
            ))}
          </div>
        </div>
      </section>

      {/* ── Recent Writing ── */}
      <section style={{ padding: "100px 5vw", background: "linear-gradient(160deg, #EFF9FF 0%, #F0FDF9 50%, #F8FCFF 100%)" }}>
        <div style={{ maxWidth: 900, margin: "0 auto" }}>
          <div className="reveal" style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 40 }}>
            <div>
              <p className="section-label">Writing</p>
              <h2 className="font-display" style={{ fontSize: "clamp(28px, 3vw, 44px)", lineHeight: 1.1, color: "var(--ink)" }}>
                Thoughts &amp; <em className="gradient-text" style={{ fontStyle: "italic" }}>ideas</em>.
              </h2>
            </div>
            <Link href="/writing" style={{ fontSize: 13, color: "var(--ink-mute)", textDecoration: "none" }}>
              All posts →
            </Link>
          </div>
          <div className="reveal">
            {recentPosts.map((post) => (
              <PostCard key={post.slug} post={post} />
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section style={{ background: "var(--ink)", padding: "100px 5vw", textAlign: "center" }}>
        <div className="reveal" style={{ maxWidth: 560, margin: "0 auto" }}>
          <p className="section-label" style={{ color: "var(--mint-soft)" }}>Get in touch</p>
          <h2 className="font-display" style={{ fontSize: "clamp(32px, 3.5vw, 52px)", lineHeight: 1.1, color: "#fff", marginBottom: 16 }}>
            Let&apos;s work on something <em className="gradient-text" style={{ fontStyle: "italic" }}>great</em>.
          </h2>
          <p style={{ fontSize: 16, fontWeight: 300, lineHeight: 1.7, color: "rgba(255,255,255,0.45)", marginBottom: 36 }}>
            Open to interesting projects, collaborations, and conversations.
          </p>
          <div style={{ display: "flex", gap: 14, justifyContent: "center", flexWrap: "wrap" }}>
            <a href="mailto:k.m.primm@gmail.com" className="btn btn-white btn-lg">Say hello →</a>
            <Link href="/about" className="btn btn-lg" style={{ background: "transparent", color: "rgba(255,255,255,0.7)", border: "1px solid rgba(255,255,255,0.18)" }}>
              About me
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
