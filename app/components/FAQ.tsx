"use client";

import Image from "next/image";
import { useState } from "react";

const faqs = [
  {
    question: "Do you take insurance?",
    answer:
      "Yes, I accept most major insurance providers. Please contact me to verify if your specific insurance plan is accepted.",
  },
  {
    question: "What are your rates?",
    answer:
      "My standard session rate is $150 for a 50-minute session. I also offer a sliding scale for those who qualify based on financial need.",
  },
  {
    question: "Do you have any openings?",
    answer:
      "I currently have limited availability for new clients. Please reach out to discuss scheduling options that work for both of us.",
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="w-full bg-[#FBF6F1] py-16 lg:py-24">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-start">
          {/* Left side - Arch-topped image */}
          <div className="relative w-full aspect-[3/4] rounded-t-full overflow-hidden">
            <Image
              src="/FAQ.webp"
              alt="Dried flowers in soft focus"
              fill
              className="object-cover"
            />
          </div>

          {/* Right side - FAQ accordion */}
          <div className="space-y-8">
            {/* Heading */}
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-light text-gray-900 mb-12">
              FAQs
            </h2>

            {/* FAQ Items */}
            <div className="space-y-0">
              {faqs.map((faq, index) => (
                <div
                  key={index}
                  className="border-t border-gray-300 last:border-b"
                >
                  {/* Question button */}
                  <button
                    onClick={() => toggleFAQ(index)}
                    className="w-full py-6 flex items-center justify-between text-left hover:text-gray-600 transition-colors group"
                  >
                    <span className="text-2xl lg:text-3xl font-light text-gray-900 pr-4 group-hover:text-gray-600">
                      {faq.question}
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

                  {/* Answer (expandable) */}
                  <div
                    className={`overflow-hidden transition-all duration-300 ease-in-out ${
                      openIndex === index
                        ? "max-h-96 opacity-100"
                        : "max-h-0 opacity-0"
                    }`}
                  >
                    <div className="pb-6 pr-12">
                      <p className="text-base lg:text-lg font-light text-gray-700 leading-relaxed">
                        {faq.answer}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
