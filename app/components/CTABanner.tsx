import Link from "next/link";

export default function CTABanner() {
  return (
    <section className="w-full bg-[#7E7B46] py-20 lg:py-32">
      <div className="max-w-4xl mx-auto px-6 lg:px-12 text-center">
        {/* Main heading */}
        <h2 className="text-4xl sm:text-5xl lg:text-6xl font-light text-white mb-8">
          Get started today.
        </h2>

        <p className="text-base lg:text-lg font-light text-white/90 leading-relaxed mb-12">
          Ready to take the first step towards a happier, healthier you? Contact
          me to book your first session. I look forward to starting this
          therapeutic journey with you.
        </p>

        {/* CTA Button */}
        <div className="flex justify-center">
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-10 py-4 border-2 border-white text-white text-sm font-light tracking-widest uppercase hover:bg-white hover:text-[#9B9971] transition-all duration-300"
          >
            GET IN TOUCH
            <span className="text-lg">→</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
