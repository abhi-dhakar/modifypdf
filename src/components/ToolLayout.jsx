/**
 * ToolLayout — wraps all tool pages with a consistent heading + card layout.
 *
 * @param {string}    title        — Page h1 heading
 * @param {string}    description  — Subtitle below the heading
 * @param {boolean}   hideHeader   — When true, hides title + description
 * @param {boolean}   noCard       — When true, removes the white card wrapper
 * @param {ReactNode} children     — Tool content
 */
export default function ToolLayout({
  title,
  description,
  children,
  hideHeader = false,
  noCard = false,
}) {
  return (
    <div className="max-w-5xl mx-auto w-full">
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
            rounded-xl sm:rounded-3xl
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
