"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import Link from "next/link";
import { Cookie, X } from "lucide-react";

/** Consent storage key */
const CONSENT_KEY = "cookie-consent";

/** Consent values */
const CONSENT = {
  ACCEPTED: "accepted",
  REJECTED: "rejected",
};

/**
 * Dispatches a custom event so other components (GA loader, AdSense)
 * can react to the user's consent decision without prop drilling.
 */
function dispatchConsentEvent(value) {
  if (typeof window === "undefined") return;
  window.dispatchEvent(
    new CustomEvent("cookie-consent-change", { detail: { consent: value } }),
  );
}

/**
 * Returns the current stored consent value, or null if not set.
 * Safe to call on the server (returns null).
 */
export function getStoredConsent() {
  if (typeof window === "undefined") return null;
  return localStorage.getItem(CONSENT_KEY);
}

export default function CookieConsent() {
  const [visible, setVisible] = useState(false);
  const [animating, setAnimating] = useState(false);

  // For focus trap
  const dialogRef = useRef(null);
  const firstFocusableRef = useRef(null);
  const lastFocusableRef = useRef(null);

  // ---------------------------------------------------------------------------
  // Mount: check if consent already given
  // ---------------------------------------------------------------------------
  useEffect(() => {
    const consent = localStorage.getItem(CONSENT_KEY);
    if (!consent) {
      // Short delay to avoid layout shift on first paint
      const timer = setTimeout(() => {
        setVisible(true);
        // Trigger slide-in animation on next frame
        requestAnimationFrame(() => setAnimating(true));
      }, 300);
      return () => clearTimeout(timer);
    }
  }, []);

  // ---------------------------------------------------------------------------
  // Focus trap: keep keyboard focus inside dialog while visible
  // ---------------------------------------------------------------------------
  useEffect(() => {
    if (!visible) return;

    const dialog = dialogRef.current;
    if (!dialog) return;

    // Focus the first focusable element
    const focusable = dialog.querySelectorAll(
      'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])',
    );
    const first = focusable[0];
    const last = focusable[focusable.length - 1];

    firstFocusableRef.current = first;
    lastFocusableRef.current = last;

    first?.focus();

    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        handleReject();
        return;
      }
      if (e.key !== "Tab") return;

      if (e.shiftKey) {
        if (document.activeElement === first) {
          e.preventDefault();
          last?.focus();
        }
      } else {
        if (document.activeElement === last) {
          e.preventDefault();
          first?.focus();
        }
      }
    };

    dialog.addEventListener("keydown", handleKeyDown);
    return () => dialog.removeEventListener("keydown", handleKeyDown);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [visible]);

  // ---------------------------------------------------------------------------
  // Handlers
  // ---------------------------------------------------------------------------
  const dismiss = useCallback((value) => {
    setAnimating(false);
    // Wait for slide-out animation before unmounting
    setTimeout(() => {
      localStorage.setItem(CONSENT_KEY, value);
      setVisible(false);
      dispatchConsentEvent(value);
    }, 300);
  }, []);

  const handleAccept = useCallback(() => dismiss(CONSENT.ACCEPTED), [dismiss]);
  const handleReject = useCallback(() => dismiss(CONSENT.REJECTED), [dismiss]);

  if (!visible) return null;

  return (
    <div
      ref={dialogRef}
      role="dialog"
      aria-modal="true"
      aria-label="Cookie consent"
      aria-describedby="cookie-consent-description"
      className={[
        "fixed bottom-0 left-0 right-0 z-[9999] p-4 md:pl-[236px]",
        "transition-transform duration-300 ease-out",
        animating ? "translate-y-0" : "translate-y-full",
      ].join(" ")}
    >
      <div
        className="relative max-w-4xl mx-auto bg-gray-900 text-white
                    rounded-2xl shadow-2xl p-5 sm:p-6"
      >
        {/* Close button — positioned relative to this container */}
        <button
          onClick={handleReject}
          className="absolute top-3 right-3 text-gray-500 hover:text-white
                     transition-colors p-1 rounded-md
                     focus:outline-none focus:ring-2 focus:ring-white/50"
          aria-label="Dismiss cookie consent"
        >
          <X size={18} aria-hidden="true" />
        </button>

        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 pr-6 sm:pr-0">
          {/* Icon + Text */}
          <div className="flex items-start gap-3 flex-1">
            <div
              className="w-10 h-10 bg-amber-500/20 text-amber-400 rounded-xl
                          flex items-center justify-center shrink-0 mt-0.5"
              aria-hidden="true"
            >
              <Cookie size={20} />
            </div>
            <div>
              <h3 className="font-bold text-white text-sm mb-1">
                We use cookies
              </h3>
              <p
                id="cookie-consent-description"
                className="text-sm text-gray-300 leading-relaxed"
              >
                We use cookies for analytics and advertising to improve your
                experience.{" "}
                <Link
                  href="/privacy-policy"
                  className="underline text-blue-400 hover:text-blue-300
                             transition-colors focus:outline-none
                             focus:ring-1 focus:ring-blue-400 rounded"
                >
                  Read our Privacy Policy
                </Link>
              </p>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex items-center gap-3 shrink-0 w-full sm:w-auto">
            <button
              onClick={handleReject}
              className="flex-1 sm:flex-none px-5 py-2.5 text-sm font-semibold
                         text-gray-300 bg-gray-800 hover:bg-gray-700
                         rounded-xl transition-colors min-h-[44px]
                         focus:outline-none focus:ring-2 focus:ring-white/50"
            >
              Reject
            </button>
            <button
              onClick={handleAccept}
              className="flex-1 sm:flex-none px-5 py-2.5 text-sm font-semibold
                         text-white bg-blue-600 hover:bg-blue-700
                         rounded-xl transition-colors min-h-[44px]
                         focus:outline-none focus:ring-2 focus:ring-blue-400"
            >
              Accept All
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
