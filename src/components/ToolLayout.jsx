export default function ToolLayout({ title, description, children }) {
  return (
    <div className="max-w-5xl mx-auto">
      <h1 className="text-3xl font-bold mb-2">{title}</h1>

      <p className="text-gray-600 mb-8">{description}</p>

      <div className="border-2 border-dashed border-blue-400 bg-gray-200 rounded-xl p-16 text-center">
        {children}
      </div>
    </div>
  );
}
