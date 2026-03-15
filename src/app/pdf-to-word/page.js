import ToolLayout from "@/components/ToolLayout";

export default function PDFtoWord() {
  return (
    <ToolLayout
      title="PDF to Word"
      description="Convert your PDF documents into editable Word files."
    >
      <button className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors">
        Select PDF files
      </button>
    </ToolLayout>
  );
}
