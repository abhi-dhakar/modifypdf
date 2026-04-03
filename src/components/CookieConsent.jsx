// src/components/CookieConsent.jsx
"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Cookie, X } from "lucide-react";

export default function CookieConsent() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    // Small delay to avoid layout shift on page load
    const timer = setTimeout(() => {
      const consent = localStorage.getItem("cookie-consent");
      if (!consent) setVisible(true);
    }, 1500);

    return () => clearTimeout(timer);
  }, []);

  const handleAccept = () => {
    localStorage.setItem("cookie-consent", "accepted");
    setVisible(false);
  };

  const handleReject = () => {
    localStorage.setItem("cookie-consent", "rejected");
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <div
      className="fixed bottom-0 left-0 right-0 z-[9999] p-4 md:pl-[236px]"
      role="dialog"
      aria-label="Cookie consent"
    >
      <div
        className="max-w-4xl mx-auto bg-gray-900 text-white rounded-2xl
                    shadow-2xl p-5 sm:p-6"
      >
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
          {/* Icon + Text */}
          <div className="flex items-start gap-3 flex-1">
            <div
              className="w-10 h-10 bg-amber-500/20 text-amber-400 rounded-xl
                          flex items-center justify-center shrink-0 mt-0.5"
            >
              <Cookie size={20} />
            </div>
            <div>
              <h3 className="font-bold text-white text-sm mb-1">
                We use cookies
              </h3>
              <p className="text-sm text-gray-300 leading-relaxed">
                We use cookies for analytics and advertising to improve your
                experience.{" "}
                <Link
                  href="/privacy-policy"
                  className="underline text-blue-400 hover:text-blue-300
                             transition-colors"
                >
                  Read our Privacy Policy
                </Link>
              </p>
            </div>
          </div>

          {/* Buttons */}
          <div className="flex items-center gap-3 shrink-0 w-full sm:w-auto">
            <button
              onClick={handleReject}
              className="flex-1 sm:flex-none px-5 py-2.5 text-sm font-semibold
                         text-gray-300 bg-gray-800 hover:bg-gray-700
                         rounded-xl transition-colors min-h-[44px]"
            >
              Reject
            </button>
            <button
              onClick={handleAccept}
              className="flex-1 sm:flex-none px-5 py-2.5 text-sm font-semibold
                         text-white bg-blue-600 hover:bg-blue-700
                         rounded-xl transition-colors min-h-[44px]"
            >
              Accept All
            </button>
          </div>

          {/* Close */}
          <button
            onClick={handleReject}
            className="absolute top-3 right-3 sm:static text-gray-500
                       hover:text-white transition-colors p-1"
            aria-label="Close cookie consent"
          >
            <X size={18} />
          </button>
        </div>
      </div>
    </div>
  );
}
