"use client";

import { useState } from "react";
import { ChevronDown, Files } from "lucide-react";

export default function FaqAccordion({ faqs }) {
  const [openFaq, setOpenFaq] = useState(null);

  return (
    <div className="flex flex-col gap-3">
      {faqs.map((item, i) => (
        <div key={i} className="bg-white border rounded-xl overflow-hidden">
          <button
            onClick={() => setOpenFaq(openFaq === i ? null : i)}
            className="w-full flex items-center justify-between gap-3
                       px-4 sm:px-5 py-4 text-left touch-manipulation"
          >
            <div className="flex items-center gap-3">
              <Files size={15} className="text-blue-500 shrink-0" />
              <span className="font-medium text-sm sm:text-base text-gray-800">
                {item.q}
              </span>
            </div>
            <ChevronDown
              size={18}
              className={`text-gray-400 shrink-0 transition-transform duration-200 ${
                openFaq === i ? "rotate-180" : ""
              }`}
            />
          </button>
          {openFaq === i && (
            <div className="px-4 sm:px-5 pb-4 animate-fadeIn">
              <p className="text-xs sm:text-sm text-gray-500 leading-relaxed pl-7">
                {item.a}
              </p>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
