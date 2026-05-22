import type { Project } from "@/lib/projects";
import Link from "next/link";

export default function ProjectCard({ project }: { project: Project }) {
  return (
    <Link
      href={`/projects/${project.slug}`}
      className="group block rounded-lg border border-gray-100 p-5 hover:border-gray-300 transition-colors"
    >
      <div className="flex items-start justify-between gap-4">
        <div>
          <h3 className="font-medium group-hover:underline">{project.title}</h3>
          <p className="mt-1 text-sm text-gray-600">{project.description}</p>
          {project.tags.length > 0 && (
            <div className="mt-3 flex flex-wrap gap-2">
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full bg-gray-100 px-2.5 py-0.5 text-xs text-gray-600"
                >
                  {tag}
                </span>
              ))}
            </div>
          )}
        </div>
        <span className="text-gray-400 group-hover:text-gray-600 transition-colors shrink-0">
          →
        </span>
      </div>
    </Link>
  );
}
