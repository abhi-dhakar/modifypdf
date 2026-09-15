import Breadcrumbs from "@/components/Breadcrumbs";

/**
 * ToolLayout — wraps all tool pages with a consistent heading + card layout.
 *
 * @param {string}    title        — Page h1 heading
 * @param {string}    description  — Subtitle below the heading
 * @param {boolean}   hideHeader   — When true, hides title + description
 * @param {boolean}   noCard       — When true, removes the white card wrapper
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
  "About": "/about",
  "Contact": "/contact",
  "Contact Us": "/contact",
  "Privacy Policy": "/privacy-policy",
  "Terms of Service": "/terms",
  "Terms": "/terms",
  "Blog": "/blog",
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
  const crumbPath = breadcrumbPath || TITLE_TO_PATH[title] || `/${crumbName.toLowerCase().replace(/\s+/g, "-")}`;

  return (
    <div className="max-w-5xl mx-auto w-full">
      {/* Breadcrumbs – visible + JSON-LD for SEO */}
      {!hideHeader && crumbName && (
        <Breadcrumbs items={[{ name: crumbName, href: crumbPath }]} />
      )}
      {/* Fallback breadcrumb when header hidden (tool active state) still show minimal trail for crawlers via hidden? No need */}

      {/* Heading */}
      {!hideHeader && (
        <div className="text-center sm:text-left mb-6 sm:mb-8 mt-0">
          <h1 className="text-3xl lg:text-4xl font-extrabold text-gray-900 tracking-tight mb-2 sm:mb-3">
            {title}
          </h1>
          <p className="text-base sm:text-lg text-gray-600 max-w-2xl mx-auto sm:mx-0 leading-relaxed px-1 sm:px-0">
            {description}
          </p>
        </div>
      )}

      {/* Content — with or without card wrapper */}
      {noCard ? (
        <div className="w-full">{children}</div>
      ) : (
        <div
          className="
            bg-white sm:border border-gray-200 sm:shadow-sm
            px-2 py-5 sm:p-8 lg:p-12
            overflow-x-hidden w-full
          "
        >
          {children}
        </div>
      )}
    </div>
  );
}
