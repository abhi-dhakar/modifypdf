import LockPdfContent from "@/components/LockPdfContent";

export const metadata = {
  title: "Lock PDF - Password Protect PDF Online",
  description: "Protect your PDF with password encryption and control who can open it.",
};

export default function LockPdfPage() {
  return (
    <div className="max-w-5xl mx-auto pb-20">
      <div className="mb-8">
        <h1 className="text-2xl sm:text-3xl font-extrabold text-gray-900 mb-2 tracking-tight">
          Lock PDF
        </h1>
        <p className="text-gray-500 text-sm sm:text-base max-w-2xl">
          Protect your PDF with password encryption and control who can open it.
        </p>
      </div>
      <LockPdfContent />
    </div>
  );
}
