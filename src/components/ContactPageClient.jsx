// src/components/ContactPageClient.jsx
"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Mail,
  MessageSquare,
  ChevronDown,
  Send,
  CheckCircle,
  Loader2,
  ExternalLink,
} from "lucide-react";

export default function ContactPageClient({ faqs, socials }) {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [openFaq, setOpenFaq] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) return;

    setLoading(true);

    try {
      const res = await fetch("https://formspree.io/f/mkoqyryg", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      if (!res.ok) throw new Error("Failed to send");

      setSubmitted(true);
      setForm({ name: "", email: "", message: "" });
    } catch (err) {
      alert(
        "Something went wrong. Please email us directly at abhidhakar001@gmail.com",
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto text-left">
      {/* Intro banner */}
      <div className="bg-gradient-to-r from-blue-600 to-indigo-600 rounded-2xl p-6 sm:p-8 mb-8 text-white shadow-sm">
        <div className="flex items-center gap-3 mb-3">
          <div className="w-11 h-11 rounded-xl bg-white/15 flex items-center justify-center">
            <MessageSquare size={22} />
          </div>
          <h2 className="text-xl font-bold">Get in Touch</h2>
        </div>
        <p className="text-base text-blue-100 leading-relaxed max-w-2xl">
          We typically respond within 24–48 hours. For urgent issues, email us
          directly at{" "}
          <a
            href="mailto:abhidhakar001@gmail.com"
            className="underline text-white font-semibold"
          >
            abhidhakar001@gmail.com
          </a>
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6 mb-12">
        {/* Contact form */}
        <div className="lg:col-span-3 bg-white border border-gray-200 rounded-2xl p-5 sm:p-6 shadow-sm">
          <h2 className="text-lg font-bold text-gray-900 mb-5 flex items-center gap-2">
            <Send size={18} className="text-blue-600" />
            Send a Message
          </h2>

          {submitted ? (
            <div className="flex flex-col items-center justify-center py-10 text-center animate-fadeIn">
              <CheckCircle size={52} className="text-green-500 mb-4" />
              <h3 className="text-xl font-bold text-gray-900 mb-2">
                Message Sent!
              </h3>
              <p className="text-base text-gray-600 max-w-md">
                Thanks for reaching out. We&apos;ll get back to you within 24–48
                hours.
              </p>
              <button
                onClick={() => setSubmitted(false)}
                className="mt-6 text-sm font-semibold text-blue-600 hover:text-blue-700 underline min-h-[44px]"
              >
                Send another message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col gap-5">
              <div>
                <label
                  htmlFor="name"
                  className="text-sm font-semibold text-gray-700 block mb-2"
                >
                  Your Name
                </label>
                <input
                  id="name"
                  type="text"
                  placeholder="Abhishek Nagar"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  autoComplete="name"
                  required
                  className="w-full border border-gray-300 rounded-xl px-4 min-h-[52px] text-base
                             focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent
                             transition-all placeholder-gray-400"
                />
              </div>

              <div>
                <label
                  htmlFor="email"
                  className="text-sm font-semibold text-gray-700 block mb-2"
                >
                  Email Address
                </label>
                <input
                  id="email"
                  type="email"
                  placeholder="you@email.com"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  autoComplete="email"
                  inputMode="email"
                  required
                  className="w-full border border-gray-300 rounded-xl px-4 min-h-[52px] text-base
                             focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent
                             transition-all placeholder-gray-400"
                />
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="text-sm font-semibold text-gray-700 block mb-2"
                >
                  Message
                </label>
                <textarea
                  id="message"
                  rows={6}
                  placeholder="Describe your issue, feedback, or suggestion..."
                  value={form.message}
                  onChange={(e) =>
                    setForm({ ...form, message: e.target.value })
                  }
                  required
                  className="w-full border border-gray-300 rounded-xl px-4 py-3 text-base
                             focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent
                             transition-all resize-none placeholder-gray-400"
                />
              </div>

              {/* ✅ loading spinner button */}
              <button
                type="submit"
                disabled={loading}
                className="bg-blue-600 text-white px-6 py-3.5 rounded-xl font-bold
                           hover:bg-blue-700 transition-colors text-base flex items-center
                           justify-center gap-2 disabled:opacity-60 min-h-[54px] touch-manipulation"
              >
                {loading ? (
                  <>
                    <Loader2 size={18} className="animate-spin" />
                    Sending...
                  </>
                ) : (
                  <>
                    <Send size={17} /> Send Message
                  </>
                )}
              </button>
            </form>
          )}
        </div>

        {/* Right column */}
        <div className="lg:col-span-2 flex flex-col gap-4">
          {/* Email card */}
          <div className="bg-white border border-gray-200 rounded-2xl p-5 shadow-sm">
            <div className="flex items-center gap-3 mb-3">
              <div className="bg-blue-50 text-blue-600 w-11 h-11 rounded-xl flex items-center justify-center">
                <Mail size={18} />
              </div>
              <h3 className="text-base font-bold text-gray-900">Email Us</h3>
            </div>
            <a
              href="mailto:abhidhakar001@gmail.com"
              className="text-base text-blue-600 hover:underline break-all font-medium"
            >
              abhidhakar001@gmail.com
            </a>
            <p className="text-sm text-gray-500 mt-2">
              Usually replies within 24–48 hours
            </p>
          </div>

          {/* Social links */}
          <div className="bg-white border border-gray-200 rounded-2xl p-5 shadow-sm">
            <h3 className="text-base font-bold text-gray-900 mb-4">
              Follow Us
            </h3>
            <div className="flex flex-col gap-3">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`flex items-center justify-between gap-3 border ${s.border} rounded-xl px-4 py-3
                              hover:shadow-sm transition-all min-h-[54px]`}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div
                      className={`${s.bg} ${s.color} w-10 h-10 rounded-xl flex items-center justify-center shrink-0 font-bold text-sm`}
                    >
                      {s.badge}
                    </div>
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-gray-800">
                        {s.label}
                      </p>
                      <p className="text-sm text-gray-500 truncate">
                        {s.handle}
                      </p>
                    </div>
                  </div>
                  <ExternalLink size={16} className="text-gray-400 shrink-0" />
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* FAQ */}
      <div className="mb-12">
        <h2 className="text-xl font-bold text-gray-900 mb-5">
          Frequently Asked Questions
        </h2>
        <div className="flex flex-col gap-3">
          {faqs.map((item, i) => (
            <div
              key={i}
              className="bg-white border border-gray-200 rounded-2xl overflow-hidden shadow-sm"
            >
              <button
                onClick={() => setOpenFaq(openFaq === i ? null : i)}
                className="w-full flex items-center justify-between gap-3 px-5 py-4 text-left min-h-[54px] touch-manipulation"
                aria-expanded={openFaq === i}
              >
                <span className="text-base font-semibold text-gray-900">
                  {item.q}
                </span>
                <ChevronDown
                  size={18}
                  className={`text-gray-400 shrink-0 transition-transform duration-200 ${
                    openFaq === i ? "rotate-180" : ""
                  }`}
                />
              </button>
              {openFaq === i && (
                <div className="px-5 pb-5 animate-fadeIn">
                  <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
                    {item.a}
                  </p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Footer */}
      <div className="pt-6 border-t border-gray-200 flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="text-sm text-gray-500">
          © {new Date().getFullYear()} ModifyPDF. All rights reserved.
        </p>
        <div className="flex items-center gap-5 text-sm text-gray-500">
          <Link
            href="/privacy-policy"
            className="hover:text-blue-600 transition-colors"
          >
            Privacy Policy
          </Link>
          <Link href="/terms" className="hover:text-blue-600 transition-colors">
            Terms of Service
          </Link>
        </div>
      </div>
    </div>
  );
}
