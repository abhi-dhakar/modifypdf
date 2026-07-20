import ProcessingClient from "./ProcessingClient";

export const metadata = {
  title: "Converting Images to PDF… — ModifyPDF",
  robots: { index: false, follow: false },
};

export default function ProcessingPage() {
  return <ProcessingClient />;
}
