export type Project = {
  slug: string;
  title: string;
  description: string;
  tags: string[];
  url?: string;
  github?: string;
};

export const projects: Project[] = [
  {
    slug: "example-project",
    title: "Example Project",
    description: "Replace this with your first project description.",
    tags: ["React", "TypeScript"],
    github: "https://github.com/Bone-Ronin",
  },
];
