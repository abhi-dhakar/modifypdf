import { DIRECT_LINK_URL } from "./adUnits";

export default function DirectLinkAd() {
  return (
    <aside className="mx-auto my-10 max-w-4xl px-5 sm:px-8" aria-label="Sponsored link">
      <div className="border-2 border-dashed border-nb-ink/40 bg-nb-paper px-5 py-4 text-center">
        <p className="font-mono text-[10px] font-bold uppercase tracking-widest text-nb-ink-soft">
          Sponsored
        </p>
        <a
          href={DIRECT_LINK_URL}
          target="_blank"
          rel="sponsored nofollow noopener noreferrer"
          className="mt-2 inline-block font-bold text-nb-coral-deep underline decoration-2 underline-offset-4 hover:text-nb-ink focus-visible:outline-none"
        >
          Visit our sponsor
          <span className="sr-only"> (opens in a new tab)</span>
        </a>
      </div>
    </aside>
  );
}
