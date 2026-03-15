import ToolLayout from "@/components/ToolLayout";

export default function RotatePDF() {
  return (
    <ToolLayout
      title="Rotate PDF"
      description="Rotate your PDF pages to the correct orientation."
    >
      <button className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors">
        Select PDF files
      </button>
    </ToolLayout>
  );
}
