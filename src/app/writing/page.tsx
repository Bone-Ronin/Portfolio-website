import type { Metadata } from "next";
import { posts } from "@/lib/posts";
import PostCard from "@/components/PostCard";

export const metadata: Metadata = { title: "Writing" };

export default function WritingPage() {
  return (
    <div style={{ paddingTop: 64 }}>
      <section style={{ padding: "80px 5vw 100px" }}>
        <div style={{ maxWidth: 720, margin: "0 auto" }}>
          <p className="section-label">Writing</p>
          <h1 className="font-display" style={{ fontSize: "clamp(36px, 4vw, 60px)", lineHeight: 1.06, color: "var(--ink)", marginBottom: 16 }}>
            Thoughts &amp; <em className="gradient-text" style={{ fontStyle: "italic" }}>ideas</em>.
          </h1>
          <p style={{ fontSize: 16, fontWeight: 300, lineHeight: 1.75, color: "var(--ink-mid)", maxWidth: 480, marginBottom: 64 }}>
            On software, design, and everything in between.
          </p>
          <div className="reveal">
            {posts.map((post) => (
              <PostCard key={post.slug} post={post} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
