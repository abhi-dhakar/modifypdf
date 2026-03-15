import ToolLayout from "@/components/ToolLayout";

export default function WordtoPDF() {
  return (
    <ToolLayout
      title="Word to PDF"
      description="Transform Word documents into professional PDF files."
    >
      <button className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors">
        Select Word files
      </button>
    </ToolLayout>
  );
}
