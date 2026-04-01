// src/components/ToolLayout.jsx
export default function ToolLayout({ title, description, children }) {
  return (
    <div className="max-w-5xl mx-auto w-full">
      {/* ✅ FIXED: Now centered on mobile, but left-aligned on desktop */}
      <div className="text-center sm:text-left mb-6 sm:mb-8 mt-2 sm:mt-0">
        <h1 className="text-3xl sm:text-3xl lg:text-4xl font-extrabold text-gray-900 tracking-tight mb-2 sm:mb-3">
          {title}
        </h1>

        {/* ✅ FIXED: mx-auto is removed on desktop (sm:mx-0) to align left */}
        <p className="text-base sm:text-lg text-gray-600 max-w-2xl mx-auto sm:mx-0 leading-relaxed px-1 sm:px-0">
          {description}
        </p>
      </div>

      <div
        className="bg-white sm:border border-gray-200 sm:shadow-sm rounded-xl sm:rounded-3xl
                   px-2 py-5 sm:p-8 lg:p-12 text-center overflow-hidden w-full"
      >
        {children}
      </div>
    </div>
  );
}
