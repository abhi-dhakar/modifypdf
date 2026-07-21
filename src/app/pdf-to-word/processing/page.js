import ProcessingClient from "./ProcessingClient";

export const metadata = {
  title: "Converting PDF to Word… — ModifyPDF",
  robots: { index: false, follow: false },
};

export default function ProcessingPage() {
  return <ProcessingClient />;
}
