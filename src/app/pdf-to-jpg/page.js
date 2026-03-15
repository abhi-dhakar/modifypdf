import ToolLayout from "@/components/ToolLayout";

export default function PDFtoJPG() {
  return (
    <ToolLayout
      title="PDF to JPG"
      description="Extract images or convert PDF pages into JPG images."
    >
      <button className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors">
        Select PDF files
      </button>
    </ToolLayout>
  );
}
