import ProcessingClient from "./ProcessingClient";
import HighRevenueBanner from "@/components/ads/HighRevenueBanner";

export const metadata = {
  title: "Converting Images to PDF… — ModifyPDF",
  robots: { index: false, follow: false },
};

export default function ProcessingPage() {
  return (
    <>
      <HighRevenueBanner placement="jpg-to-pdf-processing" />
      <ProcessingClient />
    </>
  );
}
