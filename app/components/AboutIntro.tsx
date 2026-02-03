"use client";
import { SidebarIcon } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

export default function AboutIntro() {
  return (
    <section className="w-full bg-[#FBF6F1] py-16 lg:py-24">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center">
          
          {/* Left side - Text content */}
          <div className="space-y-8">
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-light leading-tight text-gray-900">
              Live a fulfilling life.
            </h2>
            
            <div className="space-y-6 text-gray-700">
              <p className="text-base lg:text-lg font-light leading-relaxed">
                Life can be challenging—especially when you&lsquo;re trying to balance your personal and professional life.
              </p>
              
              <p className="text-base lg:text-lg font-light leading-relaxed">
                It&apos;s easy to feel like you&apos;re alone in facing these challenges, but I want you to know that I&rsquo;m here to help.
              </p>
            </div>

            <div className="pt-60">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 text-xl font-semibold tracking-widest uppercase text-gray-900 hover:text-gray-600 transition-colors group"
              >
                GET IN TOUCH
                <span className="text-xl font-semibold group-hover:translate-x-1 transition-transform">→</span>
              </Link>
            </div>
          </div>

          {/* Right side - Image */}
          <div className="relative w-full lg:w-188 lg:h-160">
            <Image
              src="/about.webp"
              alt="Flatlay with coffee, flowers, and notebook"
              fill
              className="object-cover rounded-lg"
              priority
            />
          </div>

        </div>
      </div>
    </section>
  );
}