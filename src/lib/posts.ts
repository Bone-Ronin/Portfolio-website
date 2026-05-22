export type Post = {
  slug: string;
  title: string;
  description?: string;
  date: string;
};

export const posts: Post[] = [
  {
    slug: "first-post",
    title: "First Post",
    description: "Replace this with your first post description.",
    date: "2026-05-22",
  },
];
