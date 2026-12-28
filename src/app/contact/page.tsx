
"use client";

import Link from "next/link";
import { useState } from "react";
import {
  ArrowLeft,
  Sparkles,
  Mail,
  MessageCircle,
  Clock,
  Send,
  CheckCircle2,
  HelpCircle,
  Headphones,
} from "lucide-react";

const faqs = [
  {
    question: "How can I purchase a digital product?",
    answer:
      "Browse the marketplace, select a product, and follow the checkout process.",
  },
  {
    question: "How do I become a seller?",
    answer:
      "Visit the Become a Seller page and submit your store application for review.",
  },
  {
    question: "Where can I find my purchased products?",
    answer:
      "After a successful purchase, your eligible downloads will appear in your buyer dashboard.",
  },
];

export default function ContactPage() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    // Contact API integration will be added later.
    setSubmitted(true);
  };

  return (
    <main className="min-h-screen bg-slate-50">
      {/* Header */}
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-5">
          <Link href="/" className="flex items-center gap-2 text-xl font-bold text-slate-900">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-violet-600 text-white">
              <Sparkles size={21} />
            </span>
            PixelMart
          </Link>

          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm font-medium text-slate-600 hover:text-violet-600"
          >
            <ArrowLeft size={16} />
            Back to Home
          </Link>
        </div>
      </header>

      {/* Hero */}
      <section className="bg-white px-5 py-16 text-center">
        <span className="inline-flex items-center gap-2 rounded-full bg-violet-50 px-4 py-2 text-sm font-semibold text-violet-700">
          <MessageCircle size={16} />
          We're Here to Help
        </span>

        <h1 className="mt-6 text-4xl font-bold tracking-tight text-slate-900 md:text-5xl">
          Get in <span className="text-violet-600">Touch</span>
        </h1>

        <p className="mx-auto mt-5 max-w-xl leading-7 text-slate-500">
          Have a question, feedback or need assistance? Send us a message and
          we'll be happy to hear from you.
        </p>
      </section>

      {/* Main Content */}
      <section className="mx-auto grid max-w-7xl gap-8 px-5 py-16 lg:grid-cols-[0.8fr_1.2fr]">
        {/* Contact Info */}
        <div className="space-y-6">
          <div>
            <p className="text-sm font-bold uppercase tracking-widest text-violet-600">
              Contact Information
            </p>
            <h2 className="mt-3 text-2xl font-bold text-slate-900">
              Let's start a conversation.
            </h2>
            <p className="mt-3 leading-7 text-slate-500">
              Choose a contact option or use the form to reach our support team.
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-6">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-violet-100 text-violet-600">
              <Mail size={23} />
            </div>
            <h3 className="mt-5 font-bold text-slate-900">Email Support</h3>
            <a
              href="mailto:support@pixelmart.com"
              className="mt-2 block text-sm text-violet-600 hover:underline"
            >
              support@pixelmart.com
            </a>
            <p className="mt-2 text-xs text-slate-400">
              Demo contact address — configure your real support email before launch.
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-6">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-100 text-blue-600">
              <Clock size={23} />
            </div>
            <h3 className="mt-5 font-bold text-slate-900">Support Hours</h3>
            <p className="mt-2 text-sm text-slate-500">
              Support availability will be announced soon.
            </p>
          </div>

          <div className="rounded-2xl bg-gradient-to-br from-violet-700 to-indigo-800 p-7 text-white">
            <Headphones size={30} />
            <h3 className="mt-5 text-xl font-bold">Need Quick Answers?</h3>
            <p className="mt-3 text-sm leading-6 text-indigo-100">
              Check our frequently asked questions for helpful information.
            </p>
            <Link
              href="mailto:support@pixelmart.com"
              className="mt-5 inline-flex items-center gap-2 text-sm font-semibold hover:gap-3"
            >
              Contact Support
              <Send size={15} />
            </Link>
          </div>
        </div>

        {/* Contact Form */}
        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm md:p-9">
          {submitted ? (
            <div className="flex min-h-[450px] flex-col items-center justify-center text-center">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
                <CheckCircle2 size={34} />
              </div>

              <h2 className="mt-6 text-2xl font-bold text-slate-900">
                Message Submitted!
              </h2>

              <p className="mt-3 max-w-sm leading-7 text-slate-500">
                Your message has been submitted in this frontend demo.
                Actual delivery will be available after backend integration.
              </p>

              <button
                onClick={() => {
                  setSubmitted(false);
                  setForm({
                    name: "",
                    email: "",
                    subject: "",
                    message: "",
                  });
                }}
                className="mt-7 rounded-xl bg-violet-600 px-6 py-3 font-semibold text-white hover:bg-violet-700"
              >
                Send Another Message
              </button>
            </div>
          ) : (
            <>
              <h2 className="text-2xl font-bold text-slate-900">
                Send Us a Message
              </h2>
              <p className="mt-2 text-sm text-slate-500">
                Fill in the form below and tell us how we can help.
              </p>

              <form onSubmit={handleSubmit} className="mt-8 space-y-5">
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="name" className="mb-2 block text-sm font-semibold text-slate-700">
                      Your Name
                    </label>
                    <input
                      id="name"
                      required
                      minLength={2}
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      placeholder="Enter your name"
                      className="h-12 w-full rounded-xl border border-slate-200 px-4 text-sm outline-none transition focus:border-violet-500 focus:ring-4 focus:ring-violet-500/10"
                    />
                  </div>

                  <div>
                    <label htmlFor="email" className="mb-2 block text-sm font-semibold text-slate-700">
                      Email Address
                    </label>
                    <input
                      id="email"
                      type="email"
                      required
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      placeholder="you@example.com"
                      className="h-12 w-full rounded-xl border border-slate-200 px-4 text-sm outline-none transition focus:border-violet-500 focus:ring-4 focus:ring-violet-500/10"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="subject" className="mb-2 block text-sm font-semibold text-slate-700">
                    Subject
                  </label>
                  <input
                    id="subject"
                    required
                    value={form.subject}
                    onChange={(e) => setForm({ ...form, subject: e.target.value })}
                    placeholder="What is this about?"
                    className="h-12 w-full rounded-xl border border-slate-200 px-4 text-sm outline-none transition focus:border-violet-500 focus:ring-4 focus:ring-violet-500/10"
                  />
                </div>

                <div>
                  <label htmlFor="message" className="mb-2 block text-sm font-semibold text-slate-700">
                    Message
                  </label>
                  <textarea
                    id="message"
                    required
                    minLength={10}
                    rows={6}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    placeholder="Write your message here..."
                    className="w-full resize-none rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none transition focus:border-violet-500 focus:ring-4 focus:ring-violet-500/10"
                  />
                </div>

                <button
                  type="submit"
                  className="flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-violet-600 font-semibold text-white shadow-lg shadow-violet-600/20 transition hover:bg-violet-700"
                >
                  Send Message
                  <Send size={17} />
                </button>
              </form>
            </>
          )}
        </div>
      </section>

      {/* FAQ */}
      <section className="border-t border-slate-200 bg-white px-5 py-16">
        <div className="mx-auto max-w-4xl">
          <div className="mb-9 text-center">
            <HelpCircle size={30} className="mx-auto text-violet-600" />
            <h2 className="mt-4 text-3xl font-bold text-slate-900">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="space-y-4">
            {faqs.map((faq) => (
              <details
                key={faq.question}
                className="group rounded-xl border border-slate-200 bg-slate-50 p-5"
              >
                <summary className="cursor-pointer list-none font-semibold text-slate-800">
                  <span className="flex items-center justify-between gap-4">
                    {faq.question}
                    <span className="text-xl text-violet-600 transition group-open:rotate-45">
                      +
                    </span>
                  </span>
                </summary>
                <p className="mt-4 text-sm leading-7 text-slate-500">
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
