import ProcessingClient from "./ProcessingClient";
import HighRevenueBanner from "@/components/ads/HighRevenueBanner";

export const metadata = {
  title: "Compressing your PDF… — ModifyPDF",
  robots: { index: false, follow: false },
};

export const viewport = {
  themeColor: "#fdf6e3",
};

export default function ProcessingPage() {
  return (
    <>
      <HighRevenueBanner placement="compress-pdf-processing" />
      <ProcessingClient />
    </>
  );
}
