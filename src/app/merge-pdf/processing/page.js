import ProcessingClient from "./ProcessingClient";

export const metadata = {
  title: "Merging your PDFs… — ModifyPDF",
  robots: { index: false, follow: false },
};

export default function ProcessingPage() {
  return <ProcessingClient />;
}
