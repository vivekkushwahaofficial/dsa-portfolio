import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="sticky top-0 z-50 border-b bg-white shadow-sm">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
        {/* Logo */}
        <Link href="/" className="text-2xl font-bold text-blue-600">
          DSA Portfolio
        </Link>

        {/* Navigation */}
        <div className="flex items-center gap-8">
          <Link href="/" className="text-gray-600 hover:text-blue-600">
            Dashboard
          </Link>

          <Link href="/problems" className="text-gray-600 hover:text-blue-600">
            Problems
          </Link>

          <Link href="/analytics" className="text-gray-600 hover:text-blue-600">
            Analytics
          </Link>

          <a
            href="https://github.com/vivekkushwahaofficial"
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-600 hover:text-blue-600"
          >
            GitHub
          </a>
        </div>
      </div>
    </nav>
  );
}