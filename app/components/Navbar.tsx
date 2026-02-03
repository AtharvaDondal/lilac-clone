import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="w-full bg-[#FBF6F1]">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="flex justify-between items-center gap-2 h-20 lg:h-24">
          {/* Logo */}
          <Link
            href="/"
            className="text-2xl lg:text-3xl font-semibold  tracking-wide text-gray-800 hover:text-gray-600 transition-colors"
          >
            Lilac Template
          </Link>

          {/* Navigation Links */}
          <div className="flex items-center gap-8 lg:gap-12">
            <Link
              href="/blog"
              className="text-base lg:text-lg font-semibold text-gray-800 hover:text-gray-600 transition-colors"
            >
              Blog
            </Link>
            <Link
              href="/contact"
              className="text-base lg:text-lg font-semibold text-gray-800 hover:text-gray-600 transition-colors"
            >
              Contact
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}
