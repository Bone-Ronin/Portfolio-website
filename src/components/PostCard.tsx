import type { Post } from "@/lib/posts";
import Link from "next/link";

export default function PostCard({ post }: { post: Post }) {
  return (
    <Link
      href={`/writing/${post.slug}`}
      className="group flex items-center justify-between py-3 border-b border-gray-100 last:border-0"
    >
      <div>
        <h3 className="font-medium group-hover:underline">{post.title}</h3>
        {post.description && (
          <p className="mt-0.5 text-sm text-gray-600">{post.description}</p>
        )}
      </div>
      <span className="text-sm text-gray-400 shrink-0 ml-4">{post.date}</span>
    </Link>
  );
}
