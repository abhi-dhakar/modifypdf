import Breadcrumbs from "@/components/Breadcrumbs";

/**
 * ToolLayout — wraps all tool pages with a consistent heading + card layout.
 *
 * @param {string}    title        — Page h1 heading
 * @param {string}    description  — Subtitle below the heading
 * @param {boolean}   hideHeader   — When true, hides title + description
 * @param {boolean}   noCard       — When true, removes the paper card wrapper
 * @param {string}    breadcrumbLabel — Label used for breadcrumb last item (defaults to title)
 * @param {ReactNode} children     — Tool content
 */
const TITLE_TO_PATH = {
  "Merge PDF": "/merge-pdf",
  "Split PDF": "/split-pdf",
  "Compress PDF": "/compress-pdf",
  "PDF to Word": "/pdf-to-word",
  "Word to PDF": "/word-to-pdf",
  "JPG to PDF": "/jpg-to-pdf",
  "PDF to JPG": "/pdf-to-jpg",
  "Rotate PDF": "/rotate-pdf",
  "Add Watermark": "/add-watermark",
  "Lock PDF": "/lock-pdf",
  "Unlock PDF": "/unlock-pdf",
  "About ModifyPDF": "/about",
  About: "/about",
  Contact: "/contact",
  "Contact Us": "/contact",
  "Privacy Policy": "/privacy-policy",
  "Terms of Service": "/terms",
  Terms: "/terms",
  Blog: "/blog",
};

export default function ToolLayout({
  title,
  description,
  children,
  hideHeader = false,
  noCard = false,
  breadcrumbLabel,
  breadcrumbPath,
}) {
  const crumbName = breadcrumbLabel || title;
  const crumbPath =
    breadcrumbPath ||
    TITLE_TO_PATH[title] ||
    `/${crumbName.toLowerCase().replace(/\s+/g, "-")}`;

  return (
    <div className="mx-auto w-full max-w-5xl">
      {/* Breadcrumbs – visible + JSON-LD for SEO */}
      {!hideHeader && crumbName && (
        <Breadcrumbs items={[{ name: crumbName, href: crumbPath }]} />
      )}

      {/* Heading */}
      {!hideHeader && (
        <div className="mb-6 mt-1 sm:mb-8">
          <p className="nb-kicker mb-3">Free PDF tool</p>
          <h1 className="text-[34px] leading-[0.98] tracking-[-0.03em] text-nb-ink sm:text-[52px]">
            {title}
          </h1>
          <p className="mt-3 max-w-2xl text-base leading-7 text-nb-ink-soft sm:text-lg">
            {description}
          </p>
        </div>
      )}

      {/* Content — with or without card wrapper */}
      {noCard ? (
        <div className="w-full">{children}</div>
      ) : (
        <div
          className="w-full overflow-x-hidden bg-nb-paper px-2 py-5 sm:border-[3px] sm:border-nb-ink sm:p-8 sm:shadow-nb lg:p-10"
        >
          {children}
        </div>
      )}
    </div>
  );
}
