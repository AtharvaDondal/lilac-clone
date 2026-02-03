import Link from "next/link";

export default function Bottomfooter() {
  return (
    <div className="bg-[#E5E0DA] py-8 lg:py-10">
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
  );
}
