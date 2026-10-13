import Script from "next/script";
import { PROFITABLERATE_SITE_SCRIPTS } from "./adUnits";

/**
 * The two supplied scripts are site-level formats. They have no ad container
 * or placement key, so each is loaded once from the root layout after hydration.
 */
export default function ProfitablerateSiteScripts() {
  return (
    <>
      {PROFITABLERATE_SITE_SCRIPTS.map((src, index) => (
        <Script
          key={src}
          id={`profitablerate-site-script-${index + 1}`}
          src={src}
          strategy="afterInteractive"
        />
      ))}
    </>
  );
}
