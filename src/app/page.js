export default function Home() {
  return (
    <div className="flex items-center justify-center">
      <div className="w-full max-w-4xl border-2 border-dashed border-blue-400 bg-gray-200 rounded-xl p-20 text-center">
        <div className="text-5xl mb-6">☁️</div>

        <button className="bg-blue-600 text-white px-6 py-3 rounded-lg font-medium">
          Select files
        </button>

        <p className="mt-4 text-gray-700">
          Add PDF, image, Word, Excel, and PowerPoint files
        </p>

        <p className="mt-2 text-sm text-gray-500">
          Supported formats: PDF DOC XLS PPT PNG JPG
        </p>
      </div>
    </div>
  );
}
