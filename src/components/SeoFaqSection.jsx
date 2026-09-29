// src/components/SeoFaqSection.jsx

"use client";
import { useState } from "react";

export default function SeoFaqSection({
  faqs = [],
  heading = "Frequently Asked Questions",
}) {
  const [open, setOpen] = useState(null);

  return (
    <section className="border-t-[3px] border-nb-ink bg-nb-cream px-4 py-16 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-3xl">
        <p className="nb-kicker mb-4">FAQ</p>
        <h2 className="mb-10 text-3xl leading-[1.05] tracking-tight text-nb-ink sm:text-[38px]">
          {heading}
        </h2>

        <div className="flex flex-col divide-y-[3px] divide-nb-ink border-[3px] border-nb-ink bg-nb-paper shadow-nb">
          {faqs.map((faq, i) => (
            <div key={i} className={open === i ? "bg-nb-lemon-soft" : "bg-nb-paper"}>
              <button
                onClick={() => setOpen(open === i ? null : i)}
                aria-expanded={open === i}
                className="flex min-h-[56px] w-full items-center justify-between gap-4 px-5 py-4 text-left transition-colors hover:bg-nb-lemon-soft focus-visible:outline-none sm:px-6"
              >
                <span className="text-sm font-bold leading-snug text-nb-ink sm:text-base">
                  {faq.question}
                </span>
                <span
                  className={`flex h-7 w-7 flex-none items-center justify-center border-2 border-nb-ink bg-nb-paper transition-transform duration-200 ${ open === i ? "rotate-45" : "" }`}
                  aria-hidden="true"
                >
                  <svg
                    className="h-3.5 w-3.5 text-nb-ink"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={3}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M12 4v16m8-8H4"
                    />
                  </svg>
                </span>
              </button>

              <div
                className={`grid transition-[grid-template-rows] duration-300 ease-out ${ open === i ? "grid-rows-[1fr]" : "grid-rows-[0fr]" }`}
              >
                <div className="overflow-hidden">
                  <p className="px-5 pb-5 text-sm leading-7 text-nb-ink-soft sm:px-6 sm:text-base">
                    {faq.answer}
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
