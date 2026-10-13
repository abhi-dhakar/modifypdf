import ProcessingClient from "./ProcessingClient";
import HighRevenueBanner from "@/components/ads/HighRevenueBanner";

export const metadata = {
  title: "Splitting your PDF… — ModifyPDF",
  robots: { index: false, follow: false },
};

export default function ProcessingPage() {
  return (
    <>
      <HighRevenueBanner placement="split-pdf-processing" />
      <ProcessingClient />
    </>
  );
}
