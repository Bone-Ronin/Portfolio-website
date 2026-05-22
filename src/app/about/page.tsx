import type { Metadata } from "next";

export const metadata: Metadata = { title: "About" };

export default function AboutPage() {
  return (
    <div style={{ paddingTop: 64 }}>
      {/* Hero strip */}
      <section style={{ padding: "80px 5vw 100px" }}>
        <div style={{ maxWidth: 720, margin: "0 auto" }}>
          <p className="section-label">About</p>
          <h1 className="font-display" style={{ fontSize: "clamp(36px, 4vw, 60px)", lineHeight: 1.06, color: "var(--ink)", marginBottom: 32 }}>
            Hi, I&apos;m <em className="gradient-text" style={{ fontStyle: "italic" }}>[Your Name]</em>.
          </h1>
          <div style={{ display: "flex", flexDirection: "column", gap: 20, maxWidth: 560 }}>
            <p style={{ fontSize: 18, fontWeight: 300, lineHeight: 1.75, color: "var(--ink-mid)" }}>
              I&apos;m a software developer based in [Location]. I build [what you build] and write about [what you write about].
            </p>
            <p style={{ fontSize: 16, fontWeight: 300, lineHeight: 1.75, color: "var(--ink-mid)" }}>
              Currently [what you&apos;re doing now]. Previously [past role or project].
            </p>
          </div>
        </div>
      </section>

      {/* Links strip */}
      <section style={{ padding: "64px 5vw", background: "linear-gradient(160deg, #EFF9FF 0%, #F0FDF9 50%, #F8FCFF 100%)" }}>
        <div style={{ maxWidth: 720, margin: "0 auto" }} className="reveal">
          <p className="section-label">Links</p>
          <div style={{ display: "flex", flexDirection: "column", gap: 0 }}>
            {[
              { label: "GitHub", href: "https://github.com/Bone-Ronin" },
            ].map(({ label, href }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  padding: "20px 0",
                  borderBottom: "1px solid var(--border)",
                  textDecoration: "none",
                  color: "var(--ink)",
                  fontSize: 16,
                  fontWeight: 500,
                  transition: "color 0.18s, padding-left 0.2s",
                }}
                onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.color = "var(--sky)"; (e.currentTarget as HTMLElement).style.paddingLeft = "8px"; }}
                onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.color = "var(--ink)"; (e.currentTarget as HTMLElement).style.paddingLeft = "0"; }}
              >
                {label} <span style={{ color: "var(--sky)" }}>→</span>
              </a>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
