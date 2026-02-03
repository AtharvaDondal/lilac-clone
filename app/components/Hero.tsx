"use client";

import Image from "next/image";
import Link from "next/link";

export default function Hero() {
  return (
    <section className="w-full bg-[#FBF6F1] py-12 lg:py-20">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-24 items-center">
          {/* Left side - Image with arch top */}
          <div className="relative w-full">
            <div className="relative w-full aspect-[3/4] overflow-hidden rounded-t-full">
              <Image
                src="/daiga.webp"
                alt="Person holding lilac flowers"
                fill
                className="object-cover"
                priority
              />
            </div>
          </div>

          {/* Right side - Text content */}
          <div className="flex flex-col justify-center space-y-6 lg:space-y-8">
            <div>
              <h1 className="text-7xl max-w-lg sm:text-5xl lg:text-8xl font-semibold leading-tight text-[#223614]">
                Live your life in full bloom
              </h1>
              <p className="mt-6 text-sm lg:text-base font-light text-gray-700 tracking-wide">
                Therapy for Adults in Minneapolis, MN.
              </p>
            </div>

            <div>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 px-8 py-3.5 border border-gray-900 text-gray-900 text-sm font-light tracking-widest uppercase hover:bg-gray-900 hover:text-white transition-all duration-300"
              >
                CONNECT WITH ME
                <span className="text-lg">→</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
