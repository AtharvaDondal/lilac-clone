"use client"

import Image from 'next/image';

const specialties = [
  {
    title: 'Self-Esteem',
    description: "Building a strong sense of self-worth is key to living a fulfilled life. Let's work together to bolster your self-esteem.",
    image: '/self_esteem.webp',
    alt: 'Person standing by window with coffee'
  },
  {
    title: 'Relationships',
    description: "Navigating relationships can be complex. I'm here to guide you through these complexities to help you form healthier connections.",
    image: '/relationships.webp',
    alt: 'Person sitting outdoors'
  },
  {
    title: 'Burnout',
    description: "Feeling overwhelmed by your career is more common than you think. Together, we'll identify strategies to manage and prevent burnout.",
    image: '/burnout.webp',
    alt: 'Person reading by bookshelf'
  }
];

export default function Specialties() {
  return (
    <section className="w-full bg-[#FBF6F1] py-16 lg:py-24">
      <div className="max-w-340 mx-auto px-6 lg:px-12">
        
        {/* Section heading */}
        <h2 className="text-4xl sm:text-5xl lg:text-6xl font-semibold text-center text-gray-900 mb-12 lg:mb-16">
          My Specialties
        </h2>

        {/* Specialties grid */}
        <div className="grid grid-cols-1  md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {specialties.map((specialty, index) => (
            <div
              key={index}
              className="bg-[#E5E0DA] border border-gray-300 p-8 lg:p-10 flex flex-col"
            >
              {/* Title */}
              <h3 className="text-2xl lg:text-3xl font-semibold text-gray-900 mb-6">
                {specialty.title}
              </h3>

              {/* Description */}
              <p className="text-base  text-gray-700 leading-relaxed mb-8 flex-grow">
                {specialty.description}
              </p>

              {/* Circular image */}
              <div className="relative w-full aspect-square rounded-full overflow-hidden">
                <Image
                  src={specialty.image}
                  alt={specialty.alt}
                  fill
                  className="object-cover"
                />
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}