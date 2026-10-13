import ProcessingClient from "./ProcessingClient";
import HighRevenueBanner from "@/components/ads/HighRevenueBanner";

export const metadata = {
  title: "Converting PDF to Images… — ModifyPDF",
  robots: { index: false, follow: false },
};

export default function ProcessingPage() {
  return (
    <>
      <HighRevenueBanner placement="pdf-to-jpg-processing" />
      <ProcessingClient />
    </>
  );
}
