
"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  HelpCircle,
  Search,
  ChevronDown,
  BookOpen,
  ShieldCheck,
  Users,
  Package,
  CreditCard,
  MessageCircle,
  Mail,
  ExternalLink,
} from "lucide-react";

const helpTopics = [
  {
    category: "User Management",
    icon: Users,
    questions: [
      {
        question: "How can I manage marketplace users?",
        answer:
          "Open the Users section from the admin dashboard. You can review user information and manage account status. Actual changes require backend authorization.",
      },
      {
        question: "How do I manage seller applications?",
        answer:
          "Navigate to Admin → Sellers to review submitted applications. Verify the seller information before approving or rejecting an application.",
      },
    ],
  },
  {
    category: "Product Management",
    icon: Package,
    questions: [
      {
        question: "How do I approve a product?",
        answer:
          "Open Admin → Products, review the submitted product information, and choose the appropriate approval decision.",
      },
      {
        question: "Can I remove an inappropriate product?",
        answer:
          "An administrator should review the product and take action according to the marketplace moderation policy.",
      },
    ],
  },
  {
    category: "Payments & Orders",
    icon: CreditCard,
    questions: [
      {
        question: "Where can I check transactions?",
        answer:
          "Visit Admin → Payments to review payment transaction information and payment statuses.",
      },
      {
        question: "How can I manage customer orders?",
        answer:
          "Open Admin → Orders to review order details and monitor order status.",
      },
    ],
  },
  {
    category: "Security",
    icon: ShieldCheck,
    questions: [
      {
        question: "How should I protect admin access?",
        answer:
          "Use secure authentication, strong passwords, protected sessions and server-side role-based access control. Never rely only on frontend restrictions.",
      },
      {
        question: "Where can I review platform activities?",
        answer:
          "The Activity Logs page is intended to display administrative and marketplace events. Real audit records must come from the backend.",
      },
    ],
  },
];

export default function AdminHelpPage() {
  const [search, setSearch] = useState("");
  const [openQuestion, setOpenQuestion] = useState<string | null>(null);

  const filteredTopics = helpTopics
    .map((topic) => ({
      ...topic,
      questions: topic.questions.filter(
        (item) =>
          item.question.toLowerCase().includes(search.toLowerCase()) ||
          item.answer.toLowerCase().includes(search.toLowerCase()) ||
          topic.category.toLowerCase().includes(search.toLowerCase())
      ),
    }))
    .filter((topic) => topic.questions.length > 0);

  return (
    <main className="min-h-screen bg-gray-50 px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-5xl">
        <Link
          href="/admin"
          className="mb-6 inline-flex items-center gap-2 text-sm font-medium text-gray-500 hover:text-violet-600"
        >
          <ArrowLeft size={17} />
          Back to Dashboard
        </Link>

        <section className="overflow-hidden rounded-3xl bg-gradient-to-br from-violet-700 via-violet-600 to-indigo-700 px-6 py-12 text-center text-white shadow-xl sm:px-12">
          <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-white/15">
            <HelpCircle size={30} />
          </div>
          <h1 className="text-3xl font-bold sm:text-4xl">
            Admin Help Center
          </h1>
          <p className="mx-auto mt-3 max-w-xl text-sm leading-7 text-violet-100 sm:text-base">
            Find answers and guidance for managing your PixelMart marketplace.
          </p>

          <div className="relative mx-auto mt-8 max-w-xl">
            <Search
              size={19}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
            />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search help articles..."
              className="w-full rounded-xl bg-white py-4 pl-12 pr-4 text-sm text-gray-800 shadow-lg outline-none placeholder:text-gray-400"
            />
          </div>
        </section>

        <section className="mt-8 space-y-5">
          <div>
            <h2 className="text-xl font-bold text-gray-900">
              Frequently Asked Questions
            </h2>
            <p className="mt-1 text-sm text-gray-500">
              Guidance for common administration tasks.
            </p>
          </div>

          {filteredTopics.length > 0 ? (
            filteredTopics.map((topic) => {
              const Icon = topic.icon;

              return (
                <div
                  key={topic.category}
                  className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm"
                >
                  <div className="mb-4 flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-violet-50 text-violet-600">
                      <Icon size={20} />
                    </div>
                    <h3 className="font-bold text-gray-900">
                      {topic.category}
                    </h3>
                  </div>

                  <div className="divide-y divide-gray-100">
                    {topic.questions.map((item) => {
                      const key = `${topic.category}-${item.question}`;
                      const isOpen = openQuestion === key;

                      return (
                        <div key={key}>
                          <button
                            type="button"
                            onClick={() =>
                              setOpenQuestion(isOpen ? null : key)
                            }
                            className="flex w-full items-center justify-between gap-4 py-4 text-left"
                          >
                            <span className="text-sm font-semibold text-gray-800 hover:text-violet-600">
                              {item.question}
                            </span>
                            <ChevronDown
                              size={18}
                              className={`shrink-0 text-gray-400 transition ${
                                isOpen ? "rotate-180" : ""
                              }`}
                            />
                          </button>

                          {isOpen && (
                            <p className="pb-4 pr-8 text-sm leading-7 text-gray-500">
                              {item.answer}
                            </p>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              );
            })
          ) : (
            <div className="rounded-2xl border border-gray-200 bg-white p-12 text-center">
              <Search className="mx-auto mb-3 text-gray-300" size={32} />
              <p className="font-semibold text-gray-700">
                No matching help articles
              </p>
              <p className="mt-1 text-sm text-gray-400">
                Try searching with different keywords.
              </p>
            </div>
          )}
        </section>

        <section className="mt-8 grid gap-5 sm:grid-cols-2">
          <div className="rounded-2xl border border-gray-200 bg-white p-6">
            <BookOpen className="mb-4 text-violet-600" size={25} />
            <h3 className="font-bold text-gray-900">Admin Documentation</h3>
            <p className="mt-2 text-sm leading-6 text-gray-500">
              Explore the marketplace modules and administration workflow.
            </p>
            <Link
              href="/admin/activity"
              className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-violet-600 hover:text-violet-700"
            >
              View Activity Logs
              <ExternalLink size={15} />
            </Link>
          </div>

          <div className="rounded-2xl border border-gray-200 bg-white p-6">
            <MessageCircle className="mb-4 text-violet-600" size={25} />
            <h3 className="font-bold text-gray-900">Contact Support</h3>
            <p className="mt-2 text-sm leading-6 text-gray-500">
              Need additional assistance? Visit the support management page.
            </p>
            <Link
              href="/admin/support"
              className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-violet-600 hover:text-violet-700"
            >
              Manage Support Tickets
              <ExternalLink size={15} />
            </Link>
          </div>
        </section>

        <div className="mt-8 rounded-2xl border border-violet-100 bg-violet-50 p-5">
          <div className="flex items-start gap-3">
            <Mail className="mt-1 shrink-0 text-violet-600" size={20} />
            <div>
              <h3 className="font-bold text-gray-900">Still need help?</h3>
              <p className="mt-1 text-sm text-gray-600">
                Contact the platform support team for further assistance.
              </p>
              <a
                href="mailto:support@pixelmart.com"
                className="mt-2 inline-block text-sm font-semibold text-violet-700 hover:underline"
              >
                support@pixelmart.com
              </a>
              <p className="mt-2 text-xs text-gray-400">
                Replace this demo address with your actual support email.
              </p>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
