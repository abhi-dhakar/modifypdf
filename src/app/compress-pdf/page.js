import ToolLayout from "@/components/ToolLayout";
export default function CompressPDF() {
  return (
    <ToolLayout
      title="Compress PDF"
      description="Upload a PDF to reduce its file size without losing quality."
    >
      <button className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors">
        Select PDF files
      </button>
    </ToolLayout>
  );
}
