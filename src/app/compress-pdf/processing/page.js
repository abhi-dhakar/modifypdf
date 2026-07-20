import ProcessingClient from "./ProcessingClient";

export const metadata = {
  title: "Compressing your PDF… — ModifyPDF",
  robots: { index: false, follow: false },
};

export const viewport = {
  themeColor: "#F5C857",
};

export default function ProcessingPage() {
  return <ProcessingClient />;
}
