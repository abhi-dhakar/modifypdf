import ProcessingClient from "./ProcessingClient";

export const metadata = {
  title: "Converting PDF to Images… — ModifyPDF",
  robots: { index: false, follow: false },
};

export default function ProcessingPage() {
  return <ProcessingClient />;
}
