import Link from "next/link";

export default function Nav() {
  return (
    <header className="sticky top-0 z-50 border-b border-gray-100 bg-white/80 backdrop-blur-sm">
      <nav className="mx-auto flex max-w-3xl items-center justify-between px-4 py-4">
        <Link
          href="/"
          className="font-semibold tracking-tight hover:opacity-70 transition-opacity"
        >
          KP
        </Link>
        <div className="flex gap-6 text-sm text-gray-600">
          <Link href="/projects" className="hover:text-gray-900 transition-colors">
            Projects
          </Link>
          <Link href="/writing" className="hover:text-gray-900 transition-colors">
            Writing
          </Link>
          <Link href="/about" className="hover:text-gray-900 transition-colors">
            About
          </Link>
        </div>
      </nav>
    </header>
  );
}
