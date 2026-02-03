import Image from "next/image";
import Link from "next/link";

export default function About() {
  return (
    <section className="w-full bg-cream-100 py-16 lg:py-24">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left side - Text content */}
          <div className="space-y-8">
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-light text-gray-900">
              Hi, I&apos;m Lilac.
            </h2>

            <p className="text-base lg:text-lg font-light text-gray-700 leading-relaxed max-w-xl">
              I&lsquo;m committed to providing a safe and supportive environment
              where we can explore your thoughts, feelings, and behaviors. With
              empathy and guidance, we&apos;ll work together to navigate the
              challenges life throws your way.
            </p>

            <div className="pt-4">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 px-8 py-3.5 border border-gray-900 text-gray-900 text-sm font-light tracking-widest uppercase hover:bg-gray-900 hover:text-white transition-all duration-300"
              >
                LET&apos;S CHAT
                <span className="text-lg">→</span>
              </Link>
            </div>
          </div>

          {/* Right side - Overlapping circular images */}
          <div className="relative w-full h-[600px] lg:h-[600px]">
            {/* Large arch-topped circle - person with lilac flowers */}
            <div className="absolute top-0 right-0 w-[70%] aspect-[3/4] rounded-t-full overflow-hidden">
              <Image
                src="/about-big.webp"
                alt="Person holding lilac flowers"
                fill
                className="object-cover"
              />
            </div>

            {/* Small full circle - white hydrangea */}
            <div className="absolute bottom-0 left-72 w-[45%] aspect-square rounded-full overflow-hidden  border-cream-100">
              <Image
                src="/about-small.webp"
                alt="White hydrangea flowers"
                fill
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
