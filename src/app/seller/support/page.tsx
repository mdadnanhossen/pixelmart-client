"use client";

import Link from "next/link";
import { useState } from "react";
import {
  ArrowLeft,
  Headset,
  MessageCircle,
  Mail,
  Send,
  ChevronDown,
  CircleHelp,
  CheckCircle2,
} from "lucide-react";

const faqs = [
  {
    question: "How do I publish a new digital product?",
    answer:
      "Go to Products, click Add New Product, complete the product information and submit it for admin review.",
  },
  {
    question: "How long does product approval take?",
    answer:
      "Submitted products remain pending until an administrator reviews and approves them.",
  },
  {
    question: "How can I withdraw my earnings?",
    answer:
      "Visit the Earnings section to review your available balance and payout options.",
  },
  {
    question: "How can I update my store information?",
    answer:
      "Open Store Settings from your seller dashboard to update your store profile information.",
  },
  {
    question: "What should I do if a customer reports a problem?",
    answer:
      "Review the order details and contact the platform support team if you need additional assistance.",
  },
];

export default function SellerSupportPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [subject, setSubject] = useState("");
  const [category, setCategory] = useState("General Inquiry");
  const [message, setMessage] = useState("");
  const [success, setSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!subject.trim() || !message.trim()) return;

    setSuccess(true);
    setSubject("");
    setMessage("");
    setCategory("General Inquiry");
  };

  return (
    <main className="min-h-screen bg-slate-50">
      <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
        <Link
          href="/seller"
          className="mb-6 inline-flex items-center gap-2 text-sm font-medium text-gray-500 transition hover:text-violet-600"
        >
          <ArrowLeft size={16} />
          Back to Dashboard
        </Link>

        {/* Header */}
        <div className="mb-8">
          <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-violet-100 text-violet-600">
            <Headset size={28} />
          </div>

          <h1 className="text-3xl font-bold tracking-tight text-gray-900">
            Seller Support Center
          </h1>

          <p className="mt-2 max-w-2xl text-sm leading-6 text-gray-500">
            Need help with your store, products or payments?
            We are here to help you.
          </p>
        </div>

        {/* Support Options */}
        <div className="mb-8 grid gap-5 md:grid-cols-2">
          <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
            <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-violet-100 text-violet-600">
              <MessageCircle size={22} />
            </div>

            <h2 className="text-lg font-bold text-gray-900">
              Contact Support
            </h2>

            <p className="mt-2 text-sm leading-6 text-gray-500">
              Submit a support request and describe the issue
              you are experiencing.
            </p>

            <a
              href="#contact-form"
              className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-violet-600 hover:text-violet-800"
            >
              Submit a request
              <Send size={15} />
            </a>
          </div>

          <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
            <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-blue-100 text-blue-600">
              <Mail size={22} />
            </div>

            <h2 className="text-lg font-bold text-gray-900">
              Email Support
            </h2>

            <p className="mt-2 text-sm leading-6 text-gray-500">
              Need additional assistance? Use the support
              request form to contact the platform team.
            </p>

            <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-gray-400">
              Email integration coming soon
            </span>
          </div>
        </div>

        {/* Contact Form */}
        <section
          id="contact-form"
          className="mb-8 rounded-2xl border border-gray-100 bg-white p-6 shadow-sm sm:p-8"
        >
          <div className="mb-6">
            <h2 className="text-xl font-bold text-gray-900">
              Submit a Support Request
            </h2>
            <p className="mt-1 text-sm text-gray-500">
              Tell us what you need help with.
            </p>
          </div>

          {success && (
            <div className="mb-6 flex items-start gap-3 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-700">
              <CheckCircle2 size={20} className="shrink-0" />
              <p>
                Demo request submitted successfully. Backend
                integration is still pending.
              </p>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="mb-2 block text-sm font-semibold text-gray-700">
                Issue Category
              </label>

              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm outline-none focus:border-violet-500 focus:ring-2 focus:ring-violet-100"
              >
                <option>General Inquiry</option>
                <option>Product Management</option>
                <option>Payment & Earnings</option>
                <option>Account & Security</option>
                <option>Technical Issue</option>
                <option>Other</option>
              </select>
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold text-gray-700">
                Subject
              </label>

              <input
                type="text"
                required
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                placeholder="Enter your issue subject"
                className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-violet-500 focus:ring-2 focus:ring-violet-100"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold text-gray-700">
                Describe Your Issue
              </label>

              <textarea
                required
                rows={6}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Explain your problem in detail..."
                className="w-full resize-y rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-violet-500 focus:ring-2 focus:ring-violet-100"
              />
            </div>

            <button
              type="submit"
              className="inline-flex items-center gap-2 rounded-xl bg-violet-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-violet-700"
            >
              <Send size={16} />
              Submit Request
            </button>
          </form>
        </section>

        {/* FAQs */}
        <section className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm sm:p-8">
          <div className="mb-6 flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-amber-100 text-amber-600">
              <CircleHelp size={22} />
            </div>

            <div>
              <h2 className="text-xl font-bold text-gray-900">
                Frequently Asked Questions
              </h2>
              <p className="mt-1 text-sm text-gray-500">
                Find quick answers to common seller questions.
              </p>
            </div>
          </div>

          <div className="divide-y divide-gray-100">
            {faqs.map((faq, index) => (
              <div key={faq.question} className="py-4">
                <button
                  type="button"
                  onClick={() =>
                    setOpenFaq(openFaq === index ? null : index)
                  }
                  className="flex w-full items-center justify-between gap-4 text-left"
                >
                  <span className="text-sm font-semibold text-gray-800">
                    {faq.question}
                  </span>

                  <ChevronDown
                    size={18}
                    className={`shrink-0 text-gray-400 transition-transform ${
                      openFaq === index ? "rotate-180" : ""
                    }`}
                  />
                </button>

                {openFaq === index && (
                  <p className="mt-3 pr-8 text-sm leading-6 text-gray-500">
                    {faq.answer}
                  </p>
                )}
              </div>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}