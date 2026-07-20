"use client";

import { useEffect } from "react";

// ---------------------------------------------------------------------------
// Observer options — defined outside component to avoid recreation on
// each render cycle in React Strict Mode dev double-invoke
// ---------------------------------------------------------------------------
const INTERSECTION_OPTIONS = {
  // Trigger slightly before the element fully enters the viewport
  rootMargin: "0px 0px -8% 0px",
  // Low threshold — works for both large sections and small cards.
  // Higher values (0.15) combined with negative rootMargin cause small
  // elements to never reach the threshold before the margin clips them.
  threshold: 0.08,
};

/**
 * Observes a single element and marks it visible when it intersects.
 * Unobserves after first intersection to avoid repeat triggers.
 */
function observeElement(observer, element) {
  // Skip elements already animated (e.g. after Strict Mode double-invoke)
  if (!element.classList.contains("is-visible")) {
    observer.observe(element);
  }
}

/**
 * HomeAnimations — side-effect-only component that drives scroll-reveal
 * animations for all [data-reveal] elements on the page.
 *
 * Uses:
 * - IntersectionObserver to trigger animations on scroll
 * - MutationObserver to catch elements added after initial mount
 *   (e.g. from Suspense boundaries or dynamic imports resolving)
 * - prefers-reduced-motion to skip animations for users who request it
 *
 * Returns null — no DOM output.
 */
export default function HomeAnimations() {
  useEffect(() => {
    // ── Respect user motion preference ──────────────────────────────────
    // If the user prefers reduced motion, mark all elements visible
    // immediately and skip the observer entirely. The CSS already disables
    // transitions for this preference — this just avoids unnecessary JS.
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    if (prefersReducedMotion) {
      document
        .querySelectorAll("[data-reveal]")
        .forEach((el) => el.classList.add("is-visible"));
      return;
    }

    // ── Fallback for browsers without IntersectionObserver ───────────────
    // Very old browsers — just show everything immediately
    if (!("IntersectionObserver" in window)) {
      document
        .querySelectorAll("[data-reveal]")
        .forEach((el) => el.classList.add("is-visible"));
      return;
    }

    // ── IntersectionObserver ─────────────────────────────────────────────
    const intersectionObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          intersectionObserver.unobserve(entry.target);
        }
      });
    }, INTERSECTION_OPTIONS);

    // Observe all currently-present [data-reveal] elements
    const initialElements = Array.from(
      document.querySelectorAll("[data-reveal]"),
    );
    initialElements.forEach((el) => observeElement(intersectionObserver, el));

    // ── MutationObserver ─────────────────────────────────────────────────
    // Catches [data-reveal] elements added after initial mount.
    // This handles:
    //   - Suspense boundaries that resolve after hydration
    //   - Dynamically rendered content
    //   - Client-side route transitions that add new sections
    const mutationObserver = new MutationObserver((mutations) => {
      mutations.forEach((mutation) => {
        mutation.addedNodes.forEach((node) => {
          // Only process Element nodes (not text nodes, comments, etc.)
          if (node.nodeType !== Node.ELEMENT_NODE) return;

          const element = /** @type {Element} */ (node);

          // Check if the added node itself has [data-reveal]
          if (element.hasAttribute("data-reveal")) {
            observeElement(intersectionObserver, element);
          }

          // Check descendants of the added node
          element
            .querySelectorAll("[data-reveal]")
            .forEach((child) => observeElement(intersectionObserver, child));
        });
      });
    });

    mutationObserver.observe(document.body, {
      childList: true, // Watch for added/removed children
      subtree: true, // Watch entire subtree
    });

    // ── Cleanup ──────────────────────────────────────────────────────────
    return () => {
      intersectionObserver.disconnect();
      mutationObserver.disconnect();
    };
  }, []); // Empty deps — intentional, runs once after mount

  return null;
}
