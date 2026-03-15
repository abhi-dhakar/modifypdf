import ToolLayout from "@/components/ToolLayout";

export default function JPGtoPDF() {
  return (
    <ToolLayout
      title="JPG to PDF"
      description="Convert images (JPG/JPEG) into a single PDF document."
    >
      <button className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors">
        Select Images
      </button>
    </ToolLayout>
  );
}
