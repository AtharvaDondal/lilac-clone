import Link from "next/link";

export default function Bottomfooter() {
  return (
    <footer className="w-full bg-cream-100">
      {/* Main Footer Content */}
      <div className="border-t border-gray-300">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 py-12 lg:py-16">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 lg:gap-16">
            {/* Left Column - Contact Info */}
            <div className="space-y-6">
              <h3 className="text-3xl lg:text-4xl font-light text-gray-900">
                Lilac Template
              </h3>

              <div className="space-y-3 text-base lg:text-lg font-light text-gray-800">
                <p>123 Example Road</p>
                <p>Minneapolis, MN</p>
              </div>

              <div className="space-y-2 text-base lg:text-lg font-light">
                <p>
                  <a
                    href="mailto:email@example.com"
                    className="text-gray-800 underline hover:text-gray-600 transition-colors"
                  >
                    email@example.com
                  </a>
                </p>
                <p>
                  <a
                    href="tel:5555555555"
                    className="text-gray-800 underline hover:text-gray-600 transition-colors"
                  >
                    (555) 555-5555
                  </a>
                </p>
              </div>
            </div>

            {/* Middle Column - Hours */}
            <div className="space-y-6">
              <h3 className="text-3xl lg:text-4xl font-light text-gray-900">
                Hours
              </h3>

              <div className="space-y-3 text-base lg:text-lg font-light text-gray-800">
                <p>Monday – Friday</p>
                <p>10am – 6pm</p>
              </div>
            </div>

            {/* Right Column - Navigation */}
            <div className="space-y-6">
              <h3 className="text-3xl lg:text-4xl font-light text-gray-900">
                Find
              </h3>

              <nav className="flex flex-col space-y-3 text-base lg:text-lg font-light">
                <Link
                  href="/"
                  className="text-gray-800 underline hover:text-gray-600 transition-colors w-fit"
                >
                  Home
                </Link>
                <Link
                  href="/contact"
                  className="text-gray-800 underline hover:text-gray-600 transition-colors w-fit"
                >
                  Contact
                </Link>
                <Link
                  href="/blog"
                  className="text-gray-800 underline hover:text-gray-600 transition-colors w-fit"
                >
                  Blog
                </Link>
              </nav>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Legal Section */}
      <div className="bg-cream-200 py-8 lg:py-10">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          {/* Legal Links */}
          <div className="flex flex-wrap justify-center gap-x-6 gap-y-3 mb-6 text-sm font-light">
            <Link
              href="/privacy"
              className="text-gray-800 underline hover:text-gray-600 transition-colors"
            >
              Privacy & Cookies Policy
            </Link>
            <Link
              href="/good-faith-estimate"
              className="text-gray-800 underline hover:text-gray-600 transition-colors"
            >
              Good Faith Estimate
            </Link>
            <Link
              href="/terms"
              className="text-gray-800 underline hover:text-gray-600 transition-colors"
            >
              Website Terms & Conditions
            </Link>
            <Link
              href="/disclaimer"
              className="text-gray-800 underline hover:text-gray-600 transition-colors"
            >
              Disclaimer
            </Link>
          </div>

          {/* Template Credits */}
          <p className="text-center text-sm font-light text-gray-800 mb-6">
            Website Template Credits:{" "}
            <a
              href="https://gobloomcreative.com"
              target="_blank"
              rel="noopener noreferrer"
              className="underline hover:text-gray-600 transition-colors"
            >
              Go Bloom Creative
            </a>
          </p>

          {/* Copyright */}
          <p className="text-center text-sm font-light text-gray-800">
            All Rights Reserved © 2024 Your Business Name Here, LLC.
          </p>
        </div>
      </div>
    </footer>
  );
}
