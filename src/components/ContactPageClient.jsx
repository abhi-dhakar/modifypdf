// src/components/ContactPageClient.jsx
"use client";

import { useState } from "react";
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
        "Something went wrong. Please email us directly at modifypdfofficial@gmail.com",
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto text-left">
      {/* Intro banner */}
      <div className="mb-8 border-[3px] border-nb-ink bg-nb-coral-deep p-6 text-nb-cream shadow-nb sm:p-8">
        <div className="mb-3 flex items-center gap-3">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center border-[3px] border-nb-cream bg-nb-lemon text-nb-ink">
            <MessageSquare size={22} />
          </div>
          <h2 className="text-xl font-bold">Get in Touch</h2>
        </div>
        <p className="max-w-2xl text-base leading-relaxed text-nb-cream/90">
          We typically respond within 24–48 hours. For urgent issues, email us
          directly at{" "}
          <a
            href="mailto:modifypdfofficial@gmail.com"
            className="font-bold text-nb-cream underline decoration-2 underline-offset-2 transition-colors hover:text-nb-lemon"
          >
            modifypdfofficial@gmail.com
          </a>
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6 mb-12">
        {/* Contact form */}
        <div className="border-[3px] border-nb-ink bg-nb-paper p-5 shadow-nb sm:p-6 lg:col-span-3">
          <h2 className="mb-5 flex items-center gap-2 font-display text-lg tracking-tight text-nb-ink">
            <Send size={18} strokeWidth={2.6} className="text-nb-coral-deep" />
            Send a message
          </h2>

          {submitted ? (
            <div className="animate-fadeIn flex flex-col items-center justify-center py-10 text-center">
              <span className="mb-4 flex h-16 w-16 items-center justify-center border-[3px] border-nb-ink bg-nb-lemon shadow-nb-xs">
                <CheckCircle size={30} strokeWidth={2.4} className="text-nb-ink" />
              </span>
              <h3 className="text-xl font-bold text-nb-ink mb-2">
                Message Sent!
              </h3>
              <p className="text-base text-nb-ink-soft max-w-md">
                Thanks for reaching out. We'll get back to you within 24–48
                hours.
              </p>
              <button
                onClick={() => setSubmitted(false)}
                className="nb-btn nb-btn-cream nb-btn-sm mt-6"
              >
                Send another message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col gap-5">
              <div>
                <label
                  htmlFor="name"
                  className="mb-2 block font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-nb-ink-soft"
                >
                  Your Name
                </label>
                <input
                  id="name"
                  type="text"
                  placeholder="e.g. Abhishek Nagar"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  autoComplete="name"
                  required
                  className="nb-input min-h-[52px] px-4 text-base"
                />
              </div>

              <div>
                <label
                  htmlFor="email"
                  className="mb-2 block font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-nb-ink-soft"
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
                  className="nb-input min-h-[52px] px-4 text-base"
                />
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="mb-2 block font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-nb-ink-soft"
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
                  className="nb-input resize-none px-4 py-3 text-base"
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="nb-btn nb-btn-yellow w-full text-base"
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
          <div className="border-[3px] border-nb-ink bg-nb-paper p-5 shadow-nb-xs transition-all hover:-translate-y-0.5 hover:shadow-nb">
            <div className="mb-3 flex items-center gap-3">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center border-[3px] border-nb-ink bg-nb-lemon text-nb-ink">
                <Mail size={18} strokeWidth={2.4} />
              </div>
              <h3 className="font-display text-base tracking-tight text-nb-ink">
                Email us
              </h3>
            </div>
            <a
              href="mailto:modifypdfofficial@gmail.com"
              className="text-base text-nb-coral-deep hover:underline break-all font-medium"
            >
              modifypdfofficial@gmail.com
            </a>
            <p className="text-sm text-nb-ink-soft/75 mt-2">
              Usually replies within 24–48 hours
            </p>
          </div>

          {/* Social links */}
          <div className="border-[3px] border-nb-ink bg-nb-paper p-5 shadow-nb-xs">
            <h3 className="mb-4 font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-nb-ink-soft">
              Follow along
            </h3>
            <div className="flex flex-col gap-3">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex min-h-[54px] items-center justify-between gap-3 border-2 border-nb-ink bg-nb-paper px-4 py-3 shadow-nb-xs transition-all hover:-translate-y-0.5 hover:bg-nb-lemon hover:shadow-nb-sm"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div
                      className={`flex h-10 w-10 shrink-0 items-center justify-center border-2 border-nb-ink text-sm font-bold ${s.bg} text-nb-ink`}
                    >
                      {s.badge}
                    </div>
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-nb-ink group-hover:text-nb-coral-deep transition-colors">
                        {s.label}
                      </p>
                      <p className="text-sm text-nb-ink-soft/75 truncate">
                        {s.handle}
                      </p>
                    </div>
                  </div>
                  <ExternalLink
                    size={16}
                    className="text-nb-ink-soft/65 shrink-0 group-hover:text-nb-coral-deep transition-colors"
                  />
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* FAQ */}
      <div className="mb-0">
        <h2 className="mb-5 font-display text-xl tracking-tight text-nb-ink">
          Frequently asked questions
        </h2>
        <div className="flex flex-col gap-3">
          {faqs.map((item, i) => (
            <div
              key={i}
              className={`overflow-hidden border-[3px] border-nb-ink ${openFaq === i ? "bg-nb-lemon-soft shadow-nb" : "bg-nb-paper shadow-nb-xs"}`}
            >
              <button
                onClick={() => setOpenFaq(openFaq === i ? null : i)}
                className="flex min-h-[54px] w-full touch-manipulation items-center justify-between gap-3 px-5 py-4 text-left transition-colors hover:bg-nb-lemon-soft focus-visible:outline-none"
                aria-expanded={openFaq === i}
              >
                <span className="text-base font-semibold text-nb-ink pr-4">
                  {item.q}
                </span>
                <span
                  className="flex h-7 w-7 shrink-0 items-center justify-center border-2 border-nb-ink bg-nb-paper"
                  aria-hidden="true"
                >
                  <ChevronDown
                    size={15}
                    strokeWidth={3}
                    className={`transition-transform duration-200 ${openFaq === i ? "rotate-180" : ""}`}
                  />
                </span>
              </button>
              {openFaq === i && (
                <div className="animate-fadeIn border-t-2 border-dashed border-nb-ink/40 px-5 pb-5 pt-3.5">
                  <p className="text-sm sm:text-base text-nb-ink-soft leading-relaxed">
                    {item.a}
                  </p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
