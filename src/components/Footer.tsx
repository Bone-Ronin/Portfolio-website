export default function Footer() {
  return (
    <footer className="border-t border-gray-100 py-8">
      <div className="mx-auto max-w-3xl px-4 flex items-center justify-between text-sm text-gray-500">
        <span>© {new Date().getFullYear()}</span>
        <div className="flex gap-4">
          <a
            href="https://github.com/Bone-Ronin"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-gray-900 transition-colors"
          >
            GitHub
          </a>
        </div>
      </div>
    </footer>
  );
}
