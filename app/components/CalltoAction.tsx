import Image from 'next/image';
import Link from 'next/link';

const challenges = [
  'Persistent feelings of sadness or hopelessness',
  'Trouble focusing or making decisions',
  'Difficulty maintaining relationships',
  'Feeling constantly exhausted or unmotivated',
  'A pervasive sense of being overwhelmed'
];

export default function CallToAction() {
  return (
    <section className="w-full">
      <div className="grid grid-cols-1 lg:grid-cols-2">
        
        {/* Left side - Image */}
        <div className="relative h-[400px] lg:h-auto lg:min-h-[600px]">
          <Image
            src="/CTA.webp"
            alt="Person looking up peacefully"
            fill
            className="object-cover"
          />
        </div>

        {/* Right side - Text content with purple background */}
        <div className="bg-[#D8D3E0] px-8 py-12 lg:px-16 lg:py-20 flex flex-col justify-center">
          
          {/* Main heading */}
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-light leading-tight text-gray-900 mb-8">
            You don&lsquo;t have to do this all <em className="italic">alone</em>.
          </h2>

          {/* Subheading */}
          <p className="text-base lg:text-lg font-light text-gray-800 mb-8">
            If you are facing any of these, there&apos;s hope:
          </p>

          {/* Bullet list */}
          <ul className="space-y-4 mb-10">
            {challenges.map((challenge, index) => (
              <li 
                key={index}
                className="text-base lg:text-lg font-light text-gray-800 flex items-start"
              >
                <span className="mr-3 mt-1">•</span>
                <span>{challenge}</span>
              </li>
            ))}
          </ul>

          {/* Closing paragraph */}
          <p className="text-base lg:text-lg font-light text-gray-800 mb-10">
            With empathy and guidance, we&lsquo;ll work together to navigate the challenges life throws your way.
          </p>

          {/* CTA link */}
          <div>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 text-sm font-light tracking-widest uppercase text-gray-900 hover:text-gray-600 transition-colors group"
            >
              WORK WITH ME
              <span className="text-lg group-hover:translate-x-1 transition-transform">→</span>
            </Link>
          </div>

        </div>

      </div>
    </section>
  );
}