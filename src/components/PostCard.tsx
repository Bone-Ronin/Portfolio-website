"use client";

import type { Post } from "@/lib/posts";
import Link from "next/link";

export default function PostCard({ post }: { post: Post }) {
  return (
    <Link
      href={`/writing/${post.slug}`}
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        gap: 16,
        padding: "20px 0",
        borderBottom: "1px solid var(--border)",
        textDecoration: "none",
        transition: "padding-left 0.2s",
      }}
      onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.paddingLeft = "8px"; }}
      onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.paddingLeft = "0"; }}
    >
      <div>
        <h3 className="font-display" style={{ fontSize: 18, color: "var(--ink)", marginBottom: post.description ? 4 : 0 }}>
          {post.title}
        </h3>
        {post.description && (
          <p style={{ fontSize: 14, fontWeight: 300, color: "var(--ink-mid)" }}>{post.description}</p>
        )}
      </div>
      <time style={{ fontSize: 12, color: "var(--ink-mute)", flexShrink: 0, letterSpacing: "0.04em" }}>
        {post.date}
      </time>
    </Link>
  );
}
