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
            className={`border-t-[3px] border-nb-ink px-4 py-16 sm:px-6 lg:px-8 ${ index % 2 === 0 ? "bg-nb-paper" : "bg-nb-cream-deep" }`}
          >
            <div className="mx-auto max-w-6xl">
              <div
                className={`flex flex-col items-center gap-10 lg:gap-14 ${ flip ? "lg:flex-row-reverse" : "lg:flex-row" }`}
              >
                {/* ── Image Side ── */}
                <div className="flex w-full justify-center lg:w-1/2">
                  <div
                    className={`relative aspect-[4/3] w-full max-w-md overflow-hidden border-[3px] border-nb-ink bg-nb-paper shadow-nb ${ flip ? "rotate-[1.2deg]" : "-rotate-[1.2deg]" }`}
                  >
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
                <div className="flex w-full flex-col gap-4 lg:w-1/2">
                  {section.badge && (
                    <span className="nb-chip nb-sticker w-fit">
                      {section.badge}
                    </span>
                  )}

                  <h2 className="text-2xl leading-[1.05] tracking-tight text-nb-ink sm:text-[34px]">
                    {section.heading}
                  </h2>

                  {section.subheading && (
                    <p className="nb-serif text-xl text-nb-coral-deep">
                      {section.subheading}
                    </p>
                  )}

                  <div className="flex flex-col gap-3">
                    {section.paragraphs.map((para, i) => (
                      <p key={i} className="leading-7 text-nb-ink-soft">
                        {para}
                      </p>
                    ))}
                  </div>

                  {section.bullets && section.bullets.length > 0 && (
                    <ul className="mt-2 flex list-none flex-col gap-3">
                      {section.bullets.map((item, i) => (
                        <li key={i} className="flex items-start gap-3">
                          <span
                            className="mt-1 flex h-5 w-5 flex-none items-center justify-center border-2 border-nb-ink bg-nb-lemon"
                            aria-hidden="true"
                          >
                            <svg
                              className="h-3 w-3 text-nb-ink"
                              fill="none"
                              viewBox="0 0 24 24"
                              stroke="currentColor"
                              strokeWidth={4}
                            >
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                d="M5 13l4 4L19 7"
                              />
                            </svg>
                          </span>
                          <span className="leading-7 text-nb-ink-soft">
                            {item}
                          </span>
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
