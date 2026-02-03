"use client";

import { useState } from "react";

const credentials = [
  {
    title: "Education",
    content:
      "Master of Arts in Clinical Psychology from the University of Minnesota. Bachelor of Science in Psychology from the University of Wisconsin-Madison.",
  },
  {
    title: "Licensure",
    content:
      "Licensed Professional Counselor (LPC) in the state of Minnesota. License #12345, issued 2018.",
  },
  {
    title: "Certifications",
    content:
      "Certified in Cognitive Behavioral Therapy (CBT) and Dialectical Behavior Therapy (DBT). Trauma-Focused Cognitive Behavioral Therapy certification.",
  },
];

export default function ProfessionalBackground() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleItem = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="w-full bg-[#E5E0DA] py-16 lg:py-24">
      <div className="max-w-4xl mx-auto px-6 lg:px-12">
        {/* Heading */}
        <h2 className="text-4xl sm:text-5xl lg:text-6xl font-light text-center text-gray-900 mb-12 lg:mb-16">
          My Professional Background
        </h2>

        {/* Accordion Items */}
        <div className="space-y-0">
          {credentials.map((item, index) => (
            <div key={index} className="border-t border-gray-400 last:border-b">
              {/* Title button */}
              <button
                onClick={() => toggleItem(index)}
                className="w-full py-6 lg:py-8 flex items-center justify-between text-left hover:text-gray-600 transition-colors group"
              >
                <span className="text-2xl lg:text-4xl font-light text-gray-900 pr-4 group-hover:text-gray-600">
                  {item.title}
                </span>

                {/* Plus/Minus icon */}
                <div className="flex-shrink-0 w-8 h-8 flex items-center justify-center">
                  <div className="relative w-full h-full">
                    {/* Horizontal line (always visible) */}
                    <div className="absolute top-1/2 left-0 w-full h-[2px] bg-gray-900 transform -translate-y-1/2 transition-colors group-hover:bg-gray-600" />

                    {/* Vertical line (rotates to disappear when open) */}
                    <div
                      className={`absolute left-1/2 top-0 w-[2px] h-full bg-gray-900 transform -translate-x-1/2 transition-all duration-300 group-hover:bg-gray-600 ${
                        openIndex === index
                          ? "rotate-90 opacity-0"
                          : "rotate-0 opacity-100"
                      }`}
                    />
                  </div>
                </div>
              </button>

              {/* Content (expandable) */}
              <div
                className={`overflow-hidden transition-all duration-300 ease-in-out ${
                  openIndex === index
                    ? "max-h-96 opacity-100"
                    : "max-h-0 opacity-0"
                }`}
              >
                <div className="pb-6 lg:pb-8 pr-12">
                  <p className="text-base lg:text-lg font-light text-gray-700 leading-relaxed">
                    {item.content}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
