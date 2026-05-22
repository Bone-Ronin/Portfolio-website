import Link from "next/link";
import { projects } from "@/lib/projects";
import { posts } from "@/lib/posts";
import ProjectCard from "@/components/ProjectCard";
import PostCard from "@/components/PostCard";

export default function Home() {
  const featuredProjects = projects.slice(0, 3);
  const recentPosts = posts.slice(0, 3);

  return (
    <div className="mx-auto max-w-3xl px-4 py-16">
      {/* Hero */}
      <section className="mb-20">
        <h1 className="text-4xl font-bold tracking-tight mb-4">
          Hi, I&apos;m [Your Name]
        </h1>
        <p className="text-xl text-gray-600 leading-relaxed max-w-xl">
          I build software and write about it. Currently focused on [your current focus].
        </p>
        <div className="mt-6 flex gap-4">
          <Link
            href="/projects"
            className="rounded-md bg-gray-900 px-4 py-2 text-sm text-white hover:bg-gray-700 transition-colors"
          >
            View projects
          </Link>
          <Link
            href="/writing"
            className="rounded-md border border-gray-200 px-4 py-2 text-sm hover:border-gray-400 transition-colors"
          >
            Read writing
          </Link>
        </div>
      </section>

      {/* Featured Projects */}
      <section className="mb-16">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-sm font-semibold uppercase tracking-widest text-gray-500">
            Projects
          </h2>
          <Link
            href="/projects"
            className="text-sm text-gray-500 hover:text-gray-900 transition-colors"
          >
            All projects →
          </Link>
        </div>
        <div className="flex flex-col gap-4">
          {featuredProjects.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
      </section>

      {/* Recent Writing */}
      <section>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-sm font-semibold uppercase tracking-widest text-gray-500">
            Writing
          </h2>
          <Link
            href="/writing"
            className="text-sm text-gray-500 hover:text-gray-900 transition-colors"
          >
            All posts →
          </Link>
        </div>
        <div>
          {recentPosts.map((post) => (
            <PostCard key={post.slug} post={post} />
          ))}
        </div>
      </section>
    </div>
  );
}
