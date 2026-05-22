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
    <div className="mx-auto max-w-3xl px-4 py-16">
      <Link
        href="/writing"
        className="text-sm text-gray-500 hover:text-gray-900 transition-colors mb-8 inline-block"
      >
        ← Writing
      </Link>
      <time className="text-sm text-gray-500">{post.date}</time>
      <h1 className="text-3xl font-bold tracking-tight mt-2 mb-4">{post.title}</h1>
      {post.description && (
        <p className="text-xl text-gray-600 mb-8">{post.description}</p>
      )}
      <p className="text-gray-400 italic text-sm">
        Post content goes here — add MDX support when you&apos;re ready to write.
      </p>
    </div>
  );
}
