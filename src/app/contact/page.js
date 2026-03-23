"use client";

import { useState } from "react";
import ToolLayout from "@/components/ToolLayout";
import {
  Mail,
  MessageSquare,
  ChevronDown,
  Send,
  CheckCircle,
} from "lucide-react";

export const metadata = {
  title: "Contact Us - ModifyPDF",
  description: "Get in touch with ModifyPDF for support, feedback, or queries.",
  alternates: {
    canonical: "/contact",
  },
};
export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [openFaq, setOpenFaq] = useState(null);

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
      a: "Absolutely! ModifyPDF is fully responsive and works on all modern mobile browsers on iOS and Android.",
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
      icon: "twitter",
      label: "Twitter / X",
      handle: "@modifypdf",
      href: "https://twitter.com/modifypdf",
      color: "text-sky-500",
      bg: "bg-sky-50",
      border: "border-sky-200",
    },
    {
      icon: "github",
      label: "GitHub",
      handle: "github.com/abhishek-nagar",
      href: "https://github.com/abhishek-nagar",
      color: "text-gray-700",
      bg: "bg-gray-100",
      border: "border-gray-200",
    },
    {
      icon: "linkedin",
      label: "LinkedIn",
      handle: "Abhishek Nagar",
      href: "https://linkedin.com/in/abhishek-nagar",
      color: "text-blue-700",
      bg: "bg-blue-50",
      border: "border-blue-200",
    },
  ];

const handleSubmit = async (e) => {
  e.preventDefault();
  if (!form.name || !form.email || !form.message) return;
  setLoading(true);

  try {
    const res = await fetch("https://formspree.io/f/mkoqyryg", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: form.name,
        email: form.email,
        message: form.message,
      }),
    });

    if (!res.ok) throw new Error("Failed to send");
    setSubmitted(true);
  } catch (err) {
    alert(
      "Something went wrong. Please email us directly at support@modifypdf.in",
    );
  } finally {
    setLoading(false);
  }
};

  return (
    <ToolLayout
      title="Contact Us"
      description="Have a question or feedback? We'd love to hear from you."
    >
      <div className="max-w-3xl">
        {/* Intro banner */}
        <div className="bg-gradient-to-r from-blue-600 to-indigo-600 rounded-2xl p-6 mb-8 text-white">
          <div className="flex items-center gap-3 mb-2">
            <MessageSquare size={24} />
            <h2 className="text-lg font-semibold">Get in Touch</h2>
          </div>
          <p className="text-sm text-blue-100 leading-relaxed">
            We typically respond within 24–48 hours. For urgent issues, reach
            out directly at{" "}
            <a
              href="mailto:support@modifypdf.in"
              className="underline text-white font-medium"
            >
              support@modifypdf.in
            </a>
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-6 mb-10">
          {/* Contact form */}
          <div className="lg:col-span-3 bg-white border border-gray-200 rounded-xl p-6">
            <h2 className="text-base font-semibold text-gray-800 mb-5 flex items-center gap-2">
              <Send size={16} className="text-blue-600" /> Send a Message
            </h2>

            {submitted ? (
              <div className="flex flex-col items-center justify-center py-10 text-center animate-fadeIn">
                <CheckCircle size={48} className="text-green-500 mb-4" />
                <h3 className="text-lg font-semibold text-gray-800 mb-1">
                  Message Sent!
                </h3>
                <p className="text-sm text-gray-500">
                  Thanks for reaching out. We'll get back to you within 24–48
                  hours.
                </p>
                <button
                  onClick={() => {
                    setSubmitted(false);
                    setForm({ name: "", email: "", message: "" });
                  }}
                  className="mt-5 text-sm text-blue-600 underline hover:text-blue-700"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                <div>
                  <label className="text-xs text-gray-500 block mb-1.5 font-medium">
                    Your Name
                  </label>
                  <input
                    type="text"
                    placeholder="Abhishek Nagar"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    required
                    className="w-full border border-gray-200 rounded-lg px-4 py-2.5 text-sm
                               focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent
                               transition-all placeholder-gray-300"
                  />
                </div>
                <div>
                  <label className="text-xs text-gray-500 block mb-1.5 font-medium">
                    Email Address
                  </label>
                  <input
                    type="email"
                    placeholder="you@email.com"
                    value={form.email}
                    onChange={(e) =>
                      setForm({ ...form, email: e.target.value })
                    }
                    required
                    className="w-full border border-gray-200 rounded-lg px-4 py-2.5 text-sm
                               focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent
                               transition-all placeholder-gray-300"
                  />
                </div>
                <div>
                  <label className="text-xs text-gray-500 block mb-1.5 font-medium">
                    Message
                  </label>
                  <textarea
                    rows={5}
                    placeholder="Describe your issue or feedback..."
                    value={form.message}
                    onChange={(e) =>
                      setForm({ ...form, message: e.target.value })
                    }
                    required
                    className="w-full border border-gray-200 rounded-lg px-4 py-2.5 text-sm
                               focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent
                               transition-all resize-none placeholder-gray-300"
                  />
                </div>
                <button
                  type="submit"
                  disabled={loading}
                  className="bg-blue-600 text-white px-6 py-3 rounded-lg font-medium
                             hover:bg-blue-700 transition-colors text-sm flex items-center
                             justify-center gap-2 disabled:opacity-60"
                >
                  {loading ? (
                    <>
                      <span className="w-4 h-4 border-2 border-white/40 border-t-white rounded-full animate-spin" />
                      Sending...
                    </>
                  ) : (
                    <>
                      <Send size={15} /> Send Message
                    </>
                  )}
                </button>
              </form>
            )}
          </div>

          {/* Right column */}
          <div className="lg:col-span-2 flex flex-col gap-4">
            {/* Email card */}
            <div className="bg-white border border-gray-200 rounded-xl p-5">
              <div className="flex items-center gap-3 mb-3">
                <div className="bg-blue-50 text-blue-600 w-9 h-9 rounded-lg flex items-center justify-center">
                  <Mail size={17} />
                </div>
                <h3 className="text-sm font-semibold text-gray-800">
                  Email Us
                </h3>
              </div>
              <a
                href="mailto:support@modifypdf.in"
                className="text-sm text-blue-600 hover:underline break-all"
              >
                support@modifypdf.in
              </a>
              <p className="text-xs text-gray-400 mt-1">
                Response within 24–48 hours
              </p>
            </div>

            {/* Social links */}
            <div className="bg-white border border-gray-200 rounded-xl p-5">
              <h3 className="text-sm font-semibold text-gray-800 mb-3">
                Follow Us
              </h3>
              <div className="flex flex-col gap-2">
                {socials.map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`flex items-center gap-3 border ${s.border} rounded-lg px-3 py-2.5
                                hover:shadow-sm transition-all group`}
                  >
                    <div
                      className={`${s.bg} ${s.color} w-8 h-8 rounded-lg flex items-center justify-center shrink-0`}
                    >
                      <Mail size={15} />
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs font-medium text-gray-700">
                        {s.label}
                      </p>
                      <p className="text-xs text-gray-400 truncate">
                        {s.handle}
                      </p>
                    </div>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* FAQ */}
        <div className="mb-10">
          <h2 className="text-lg font-semibold text-gray-800 mb-4">
            Frequently Asked Questions
          </h2>
          <div className="flex flex-col gap-3">
            {faqs.map((item, i) => (
              <div
                key={i}
                className="bg-white border border-gray-200 rounded-xl overflow-hidden"
              >
                <button
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  className="w-full flex items-center justify-between gap-3 px-5 py-4 text-left"
                >
                  <span className="text-sm font-medium text-gray-800">
                    {item.q}
                  </span>
                  <ChevronDown
                    size={17}
                    className={`text-gray-400 shrink-0 transition-transform duration-200
                                ${openFaq === i ? "rotate-180" : ""}`}
                  />
                </button>
                {openFaq === i && (
                  <div className="px-5 pb-4 animate-fadeIn">
                    <p className="text-sm text-gray-500 leading-relaxed">
                      {item.a}
                    </p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Footer */}
        <div className="pt-6 border-t border-gray-200 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-gray-400">
            © 2026 ModifyPDF. All rights reserved.
          </p>
          <div className="flex items-center gap-4 text-xs text-gray-400">
            <a
              href="/privacy-policy"
              className="hover:text-blue-600 transition-colors"
            >
              Privacy Policy
            </a>
            <a href="/terms" className="hover:text-blue-600 transition-colors">
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </ToolLayout>
  );
}
