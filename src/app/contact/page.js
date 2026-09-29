// src/app/contact/page.js
import ToolLayout from "@/components/ToolLayout";
import ContactPageClient from "@/components/ContactPageClient";

export const metadata = {
  title: "Contact ModifyPDF — Support, Help & Feedback",
  description:
    "Contact ModifyPDF for support, feedback, bug reports, and tool suggestions. We usually reply within 24–48 hours. Reach us anytime.",
  keywords: ["contact modifypdf", "pdf support", "modifypdf help"],
  alternates: {
    canonical: "https://www.modifypdf.in/contact",
  },
  openGraph: {
    title: "Contact ModifyPDF — Support, Help & Feedback",
    description:
      "Need help with a PDF tool or want to share feedback? Contact the ModifyPDF team.",
    url: "https://www.modifypdf.in/contact",
    siteName: "ModifyPDF",
    type: "website",
    locale: "en_IN",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Contact ModifyPDF",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Contact ModifyPDF — Support & Feedback",
    description: "Get help with PDF tools or share feedback. We reply within 24–48 hours.",
    images: ["/og-image.png"],
  },
  robots: { index: true, follow: true },
};

const faqs = [
  {
    q: "My file failed to convert. What should I do?",
    a: "Try re-uploading the file. Make sure it's not password-protected or corrupted. If the issue persists, contact us with the file name and tool you were using.",
  },
  {
    q: "Is there a file size limit?",
    a: "Currently, we support files up to 100MB. For larger files, we recommend compressing them first using our Compress PDF tool.",
  },
  {
    q: "Are my uploaded files safe?",
    a: "Yes. Files are processed temporarily and deleted automatically after the operation. We never store or share your files.",
  },
  {
    q: "Can I use ModifyPDF on my phone?",
    a: "Absolutely. ModifyPDF is fully responsive and works on all modern mobile browsers on iOS and Android.",
  },
  {
    q: "Will you add more tools in the future?",
    a: "Yes! We're actively working on adding more PDF tools. Have a suggestion? Send us a message below.",
  },
  {
    q: "Is ModifyPDF really free?",
    a: "Yes, all tools are completely free to use with no sign-up required. We're supported by non-intrusive ads.",
  },
];

const socials = [
  {
    badge: "X",
    label: "Twitter / X",
    handle: "@modifypdf",
    href: "#",
    color: "text-nb-ink",
    bg: "bg-nb-sky/40",
    border: "border-nb-ink",
  },
  {
    badge: "GH",
    label: "GitHub",
    handle: "github.com/abhi-dhakar",
    href: "https://github.com/abhi-dhakar",
    color: "text-nb-ink-soft",
    bg: "bg-nb-cream-deep",
    border: "border-nb-ink",
  },
  {
    badge: "in",
    label: "LinkedIn",
    handle: "Abhishek Nagar",
    href: "https://linkedin.com/in/abhi-dhakar",
    color: "text-nb-ink",
    bg: "bg-nb-sky/40",
    border: "border-nb-ink",
  },
];

function ContactJsonLd() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    name: "Contact ModifyPDF",
    url: "https://www.modifypdf.in/contact",
    description:
      "Contact ModifyPDF for support, help, bug reports, and feedback.",
    mainEntity: {
      "@type": "Organization",
      name: "ModifyPDF",
      url: "https://www.modifypdf.in",
      email: "modifypdfofficial@gmail.com",
    },
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.a,
      },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
    </>
  );
}

export default function ContactPage() {
  return (
    <>
      <ContactJsonLd />

      <ToolLayout
        title="Contact Us"
        description="Have a question, found a bug, or want to suggest a new PDF tool? We'd love to hear from you."
      >
        <ContactPageClient faqs={faqs} socials={socials} />
      </ToolLayout>
    </>
  );
}
