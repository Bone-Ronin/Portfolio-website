import { posts } from "@/lib/posts";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Link from "next/link";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = posts.find((p) => p.slug === slug);
  return { title: post?.title };
}

export default async function PostPage({ params }: Props) {
  const { slug } = await params;
  const post = posts.find((p) => p.slug === slug);
  if (!post) notFound();

  return (
    <div style={{ paddingTop: 64 }}>
      <section style={{ padding: "80px 5vw 100px" }}>
        <div style={{ maxWidth: 680, margin: "0 auto" }}>
          <Link href="/writing" style={{ fontSize: 13, color: "var(--ink-mute)", textDecoration: "none", display: "inline-block", marginBottom: 48 }}>
            ← Writing
          </Link>
          <time style={{ fontSize: 11, fontWeight: 600, letterSpacing: "0.14em", textTransform: "uppercase", color: "var(--sky)" }}>
            {post.date}
          </time>
          <h1 className="font-display" style={{ fontSize: "clamp(32px, 4vw, 52px)", lineHeight: 1.1, color: "var(--ink)", marginTop: 12, marginBottom: 20 }}>
            {post.title}
          </h1>
          {post.description && (
            <p style={{ fontSize: 20, fontWeight: 300, lineHeight: 1.6, color: "var(--ink-mid)", marginBottom: 48, borderBottom: "1px solid var(--border)", paddingBottom: 48 }}>
              {post.description}
            </p>
          )}
          <p style={{ fontSize: 15, color: "var(--ink-mute)", fontStyle: "italic" }}>
            Post content goes here — add MDX support when you&apos;re ready to write.
          </p>
        </div>
      </section>
    </div>
  );
}
