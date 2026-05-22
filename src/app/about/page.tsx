import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About",
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-16">
      <h1 className="text-3xl font-bold tracking-tight mb-8">About</h1>
      <div className="space-y-4 text-gray-700 leading-relaxed">
        <p className="text-lg">
          Hi, I&apos;m [Your Name]. I&apos;m a software developer based in [Location].
        </p>
        <p>
          I build [what you build] and write about [what you write about].
        </p>
        <p>Currently [what you&apos;re doing now].</p>
      </div>
      <h2 className="text-xl font-semibold mt-10 mb-4">Links</h2>
      <ul className="space-y-2 text-sm">
        <li>
          <a
            href="https://github.com/Bone-Ronin"
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-700 hover:text-gray-900 underline transition-colors"
          >
            GitHub
          </a>
        </li>
      </ul>
    </div>
  );
}
