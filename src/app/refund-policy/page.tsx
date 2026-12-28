
import Link from "next/link";
import {
  ArrowLeft,
  ShieldCheck,
  RefreshCcw,
  CheckCircle2,
  XCircle,
  Clock,
  HelpCircle,
  Mail,
  AlertCircle,
} from "lucide-react";
import Navbar from "@/components/layout/navbar";
import Footer from "@/components/layout/footer";

const refundSections = [
  {
    icon: CheckCircle2,
    title: "Eligible Refund Situations",
    description:
      "A refund request may be considered in the following situations:",
    items: [
      "The purchased product is significantly different from its description.",
      "The digital file is corrupted or cannot be accessed.",
      "The same purchase was charged more than once.",
      "A technical issue prevents the buyer from downloading the product.",
    ],
  },
  {
    icon: XCircle,
    title: "Non-Refundable Situations",
    description:
      "Refunds may not be available in the following cases:",
    items: [
      "The buyer changes their mind after downloading the product.",
      "The product description clearly explained its features and limitations.",
      "The buyer purchased the wrong product by mistake.",
      "The product has already been used or distributed in violation of its license.",
    ],
  },
];

export default function RefundPolicyPage() {
  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-white">
        <section className="relative overflow-hidden border-b border-violet-100 bg-gradient-to-br from-violet-50 via-white to-indigo-50">
          <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-violet-200/30 blur-3xl" />
          <div className="absolute -bottom-24 -left-20 h-72 w-72 rounded-full bg-indigo-200/30 blur-3xl" />

          <div className="relative mx-auto max-w-5xl px-4 py-20 text-center sm:px-6">
            <Link
              href="/"
              className="mb-8 inline-flex items-center gap-2 text-sm font-medium text-gray-500 transition hover:text-violet-600"
            >
              <ArrowLeft size={16} />
              Back to Home
            </Link>

            <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-violet-100 text-violet-600">
              <RefreshCcw size={30} />
            </div>

            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-violet-600">
              Customer Protection
            </p>

            <h1 className="text-4xl font-bold tracking-tight text-gray-900 sm:text-5xl">
              Refund Policy
            </h1>

            <p className="mx-auto mt-5 max-w-2xl text-base leading-8 text-gray-600">
              We want every PixelMart customer to have a positive
              experience. Learn how refund requests are reviewed and
              handled on our platform.
            </p>

            <p className="mt-5 text-sm text-gray-400">
              Last updated: December 20, 2026
            </p>
          </div>
        </section>

        <section className="mx-auto max-w-5xl px-4 py-16 sm:px-6">
          <div className="mb-12 rounded-2xl border border-violet-100 bg-violet-50/60 p-6 sm:p-8">
            <div className="flex items-start gap-4">
              <ShieldCheck
                size={26}
                className="mt-1 shrink-0 text-violet-600"
              />
              <div>
                <h2 className="text-lg font-bold text-gray-900">
                  Our Refund Commitment
                </h2>
                <p className="mt-2 text-sm leading-7 text-gray-600">
                  PixelMart aims to handle refund requests fairly and
                  transparently. Because digital products can be
                  downloaded and accessed immediately, refund
                  eligibility depends on the circumstances of each
                  purchase and the applicable product terms.
                </p>
              </div>
            </div>
          </div>

          <div className="space-y-12">
            <section>
              <h2 className="mb-4 text-2xl font-bold text-gray-900">
                1. General Policy
              </h2>
              <p className="leading-8 text-gray-600">
                PixelMart is a marketplace for digital products,
                including templates, graphics, UI kits, software,
                e-books, and other downloadable resources. All refund
                requests are subject to review. Submitting a request
                does not guarantee approval.
              </p>
            </section>

            {refundSections.map((section, index) => {
              const Icon = section.icon;

              return (
                <section key={section.title}>
                  <div className="mb-4 flex items-center gap-3">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-violet-50 text-violet-600">
                      <Icon size={22} />
                    </div>
                    <h2 className="text-2xl font-bold text-gray-900">
                      {index + 2}. {section.title}
                    </h2>
                  </div>

                  <p className="mb-4 leading-8 text-gray-600">
                    {section.description}
                  </p>

                  <ul className="space-y-3">
                    {section.items.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-3 text-sm leading-7 text-gray-600"
                      >
                        <CheckCircle2
                          size={17}
                          className="mt-1 shrink-0 text-violet-500"
                        />
                        {item}
                      </li>
                    ))}
                  </ul>
                </section>
              );
            })}

            <section>
              <div className="mb-4 flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-violet-50 text-violet-600">
                  <Clock size={22} />
                </div>
                <h2 className="text-2xl font-bold text-gray-900">
                  4. Refund Request Process
                </h2>
              </div>

              <p className="leading-8 text-gray-600">
                If you believe your purchase qualifies for a refund,
                contact our support team with the following details:
              </p>

              <ul className="mt-4 space-y-3 text-sm leading-7 text-gray-600">
                <li>• Your registered email address.</li>
                <li>• Order or transaction ID.</li>
                <li>• Product name and seller information.</li>
                <li>• A clear explanation of the issue.</li>
                <li>• Relevant screenshots or supporting evidence, if available.</li>
              </ul>

              <p className="mt-4 leading-8 text-gray-600">
                Our team will review the information and communicate
                the decision. Any approved refund will be processed
                through the applicable payment provider. Processing
                time may depend on that provider.
              </p>
            </section>

            <section>
              <h2 className="mb-4 text-2xl font-bold text-gray-900">
                5. Duplicate Payments
              </h2>
              <p className="leading-8 text-gray-600">
                If you are charged multiple times for the same order,
                contact support with the relevant transaction details.
                Duplicate payment claims will be reviewed and verified
                before any adjustment or refund is issued.
              </p>
            </section>

            <section>
              <h2 className="mb-4 text-2xl font-bold text-gray-900">
                6. Policy Changes
              </h2>
              <p className="leading-8 text-gray-600">
                PixelMart may update this policy as the platform
                develops. Updated terms will be published on this
                page. Users should review the policy periodically.
              </p>
            </section>
          </div>

          <div className="mt-16 rounded-3xl border border-gray-200 bg-gray-50 p-8 text-center sm:p-10">
            <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-white text-violet-600 shadow-sm">
              <HelpCircle size={25} />
            </div>

            <h2 className="text-2xl font-bold text-gray-900">
              Need Help With a Refund?
            </h2>

            <p className="mx-auto mt-3 max-w-xl text-sm leading-7 text-gray-600">
              If you have questions about a purchase or refund request,
              our support team is here to help.
            </p>

            <Link
              href="/contact"
              className="mt-6 inline-flex items-center gap-2 rounded-xl bg-violet-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-violet-200 transition hover:bg-violet-700"
            >
              <Mail size={17} />
              Contact Support
            </Link>
          </div>

          <div className="mt-10 flex items-start gap-3 rounded-xl border border-amber-200 bg-amber-50 p-5">
            <AlertCircle
              size={20}
              className="mt-0.5 shrink-0 text-amber-600"
            />
            <p className="text-xs leading-6 text-amber-800">
              <strong>Project draft:</strong> This is sample policy
              content for the PixelMart project. Before launching,
              define the actual refund window, approval criteria,
              payment-provider procedures, and seller responsibilities.
              Ensure the final policy complies with applicable laws.
            </p>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
