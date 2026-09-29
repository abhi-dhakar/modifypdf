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

  // ---------------------------------------------------------------------------
  // Focus trap: keep keyboard focus inside dialog while visible
  // ---------------------------------------------------------------------------
  useEffect(() => {
    if (!visible) return;

    const dialog = dialogRef.current;
    if (!dialog) return;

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
      } else if (document.activeElement === last) {
        e.preventDefault();
        first?.focus();
      }
    };

    dialog.addEventListener("keydown", handleKeyDown);
    return () => dialog.removeEventListener("keydown", handleKeyDown);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [visible]);

  if (!visible) return null;

  return (
    <div
      ref={dialogRef}
      role="dialog"
      aria-modal="true"
      aria-label="Cookie consent"
      aria-describedby="cookie-consent-description"
      className={[
        "fixed bottom-0 left-0 right-0 z-[9999] p-3 sm:p-4 md:pl-[196px]",
        "transition-transform duration-300 ease-out",
        animating ? "translate-y-0" : "translate-y-full",
      ].join(" ")}
    >
      <div className="nb-card relative mx-auto flex max-w-4xl flex-col gap-4 p-5 sm:flex-row sm:items-center sm:p-5">
        {/* Close button */}
        <button
          onClick={handleReject}
          className="absolute right-2.5 top-2.5 flex h-7 w-7 items-center justify-center border-2 border-nb-ink bg-nb-paper text-nb-ink transition-transform hover:rotate-6 focus-visible:outline-none"
          aria-label="Dismiss cookie consent"
        >
          <X size={15} strokeWidth={3} aria-hidden="true" />
        </button>

        {/* Icon + Text */}
        <div className="flex flex-1 items-start gap-3.5 pr-8 sm:pr-0">
          <div
            className="mt-0.5 flex h-10 w-10 flex-none items-center justify-center border-[3px] border-nb-ink bg-nb-lemon"
            aria-hidden="true"
          >
            <Cookie size={19} strokeWidth={2.4} />
          </div>
          <div>
            <h3 className="font-display text-base tracking-tight text-nb-ink">
              We use cookies
            </h3>
            <p
              id="cookie-consent-description"
              className="mt-1 text-sm leading-6 text-nb-ink-soft"
            >
              Cookies help us understand which PDF tools people actually use.{" "}
              <Link
                href="/privacy-policy"
                className="font-bold text-nb-coral-deep underline decoration-2 underline-offset-2 transition-colors hover:no-underline focus-visible:outline-none"
              >
                Read our Privacy Policy
              </Link>
            </p>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex w-full items-center gap-3 sm:w-auto sm:flex-none">
          <button
            onClick={handleReject}
            className="nb-btn nb-btn-cream nb-btn-sm flex-1 sm:flex-none"
          >
            Reject
          </button>
          <button
            onClick={handleAccept}
            className="nb-btn nb-btn-yellow nb-btn-sm flex-1 sm:flex-none"
          >
            Accept all
          </button>
        </div>
      </div>
    </div>
  );
}
