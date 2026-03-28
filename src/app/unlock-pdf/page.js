import UnlockPdfContent from "@/components/UnlockPdfContent";

export const metadata = {
  title: "Unlock PDF - Remove PDF Password Online",
  description: "Remove password protection from PDF files online for free.",
};

export default function UnlockPdfPage() {
  return (
    <div className="max-w-5xl mx-auto pb-20">
      <div className="mb-8">
        <h1 className="text-2xl sm:text-3xl font-extrabold text-gray-900 mb-2 tracking-tight">
          Unlock PDF
        </h1>
        <p className="text-gray-500 text-sm sm:text-base max-w-2xl">
          Remove password protection from PDF files online for free.
        </p>
      </div>
      <UnlockPdfContent />
    </div>
  );
}
