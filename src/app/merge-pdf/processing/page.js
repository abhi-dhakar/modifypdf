import ProcessingClient from "./ProcessingClient";
import HighRevenueBanner from "@/components/ads/HighRevenueBanner";

export const metadata = {
  title: "Merging your PDFs… — ModifyPDF",
  robots: { index: false, follow: false },
};

export default function ProcessingPage() {
  return (
    <>
      <HighRevenueBanner placement="merge-pdf-processing" />
      <ProcessingClient />
    </>
  );
}
