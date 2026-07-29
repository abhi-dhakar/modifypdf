// src/components/SeoContentSection.jsx
import Image from "next/image";

/**
 * Alternating image/content sections for SEO landing pages
 *
 * Props for `sections` array items:
 * {
 *   image: string,          // path to image in /public
 *   imageAlt: string,
 *   badge?: string,         // small label above heading
 *   heading: string,
 *   subheading?: string,
 *   paragraphs: string[],
 *   bullets?: string[],     // optional bullet list
 *   flip?: boolean,         // true = image on right
 * }
 */

export default function SeoContentSection({ sections = [] }) {
  return (
    <div className="w-full">
      {sections.map((section, index) => {
        const flip = section.flip ?? index % 2 !== 0;

        return (
          <section
            key={index}
            className={`py-16 px-4 sm:px-6 lg:px-8 ${
              index % 2 === 0 ? "bg-white" : "bg-gray-50"
            }`}
          >
            <div className="max-w-6xl mx-auto">
              <div
                className={`flex flex-col gap-10 items-center ${
                  flip ? "lg:flex-row-reverse" : "lg:flex-row"
                }`}
              >
                {/* ── Image Side ── */}
                <div className="w-full lg:w-1/2 flex justify-center">
                  <div className="relative w-full max-w-md aspect-[4/3] rounded-2xl overflow-hidden shadow-xl">
                    <Image
                      src={section.image}
                      alt={section.imageAlt}
                      fill
                      className="object-cover"
                      sizes="(max-width: 768px) 100vw, 50vw"
                    />
                  </div>
                </div>

                {/* ── Content Side ── */}
                <div className="w-full lg:w-1/2 flex flex-col gap-4">
                  {section.badge && (
                    <span className="inline-block w-fit text-xs font-semibold uppercase tracking-widest text-red-600 bg-red-50 border border-red-100 rounded-full px-3 py-1">
                      {section.badge}
                    </span>
                  )}

                  <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 leading-tight">
                    {section.heading}
                  </h2>

                  {section.subheading && (
                    <p className="text-lg font-medium text-gray-500">
                      {section.subheading}
                    </p>
                  )}

                  <div className="flex flex-col gap-3">
                    {section.paragraphs.map((para, i) => (
                      <p key={i} className="text-gray-600 leading-relaxed">
                        {para}
                      </p>
                    ))}
                  </div>

                  {section.bullets && section.bullets.length > 0 && (
                    <ul className="flex flex-col gap-2 mt-2">
                      {section.bullets.map((item, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <span className="mt-1 flex-shrink-0 w-5 h-5 rounded-full bg-red-100 flex items-center justify-center">
                            <svg
                              className="w-3 h-3 text-red-600"
                              fill="none"
                              viewBox="0 0 24 24"
                              stroke="currentColor"
                              strokeWidth={3}
                            >
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                d="M5 13l4 4L19 7"
                              />
                            </svg>
                          </span>
                          <span className="text-gray-600">{item}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </div>
            </div>
          </section>
        );
      })}
    </div>
  );
}
