
import Link from "next/link";
import {
  ArrowLeft,
  Sparkles,
  FileText,
  UserCheck,
  ShoppingCart,
  Store,
  CreditCard,
  ShieldCheck,
  AlertCircle,
  Scale,
} from "lucide-react";

const terms = [
  {
    icon: UserCheck,
    title: "1. Account Registration",
    description:
      "Users must provide accurate information when creating an account. You are responsible for maintaining the confidentiality of your login credentials and for activity under your account.",
  },
  {
    icon: ShoppingCart,
    title: "2. Buying Digital Products",
    description:
      "Customers should review product descriptions, previews, pricing and licensing information before purchasing. Access to purchased files is subject to the product terms and successful payment confirmation.",
  },
  {
    icon: Store,
    title: "3. Seller Responsibilities",
    description:
      "Sellers must have the necessary rights to distribute the products they upload. Product descriptions must be accurate. Uploading stolen, illegal, misleading or infringing content is prohibited.",
  },
  {
    icon: CreditCard,
    title: "4. Payments and Refunds",
    description:
      "Payments are subject to the available payment methods and applicable transaction terms. Refund eligibility and procedures should be defined in the platform's published refund policy.",
  },
  {
    icon: ShieldCheck,
    title: "5. Intellectual Property",
    description:
      "Creators retain rights to their original work unless otherwise agreed. Purchasing a digital product does not automatically transfer copyright or ownership to the buyer.",
  },
  {
    icon: AlertCircle,
    title: "6. Prohibited Activities",
    description:
      "Users must not attempt fraud, unauthorized access, distribute malicious files, manipulate reviews, or interfere with the normal operation of the marketplace.",
  },
  {
    icon: Scale,
    title: "7. Account Suspension",
    description:
      "PixelMart may restrict or suspend accounts that violate platform rules, subject to applicable law and any required notice or review process.",
  },
];

export default function TermsPage() {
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
      <section className="bg-gradient-to-br from-violet-700 to-indigo-950 px-5 py-16 text-center text-white">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl border border-white/20 bg-white/10">
          <FileText size={33} />
        </div>

        <h1 className="mt-6 text-4xl font-bold md:text-5xl">
          Terms & Conditions
        </h1>

        <p className="mx-auto mt-5 max-w-2xl leading-7 text-indigo-100">
          Please review the terms and guidelines for using the PixelMart
          digital marketplace.
        </p>

        <p className="mt-5 text-sm text-indigo-200">
          Last updated: December 19, 2026
        </p>
      </section>

      {/* Content */}
      <section className="mx-auto max-w-4xl px-5 py-16">
        <div className="rounded-2xl border border-amber-200 bg-amber-50 p-6">
          <div className="flex items-center gap-3">
            <AlertCircle className="shrink-0 text-amber-600" size={23} />
            <h2 className="font-bold text-amber-900">
              Project Draft Notice
            </h2>
          </div>

          <p className="mt-3 text-sm leading-7 text-amber-800">
            This is draft Terms & Conditions content for the PixelMart
            project. It is not legal advice. Review and adapt it to the
            actual platform features, refund rules, seller agreements and
            applicable laws before public launch.
          </p>
        </div>

        <div className="mt-10">
          <h2 className="text-xl font-bold text-slate-900">
            Introduction
          </h2>

          <p className="mt-3 leading-8 text-slate-600">
            These Terms & Conditions describe the intended rules for accessing
            and using PixelMart. By creating an account or using marketplace
            services, users should read and agree to the applicable terms.
          </p>
        </div>

        <div className="mt-8 space-y-5">
          {terms.map((term) => {
            const Icon = term.icon;

            return (
              <article
                key={term.title}
                className="rounded-2xl border border-slate-200 bg-white p-6 transition hover:shadow-md"
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-violet-100 text-violet-600">
                    <Icon size={21} />
                  </div>

                  <h3 className="text-lg font-bold text-slate-900">
                    {term.title}
                  </h3>
                </div>

                <p className="mt-4 text-sm leading-8 text-slate-600">
                  {term.description}
                </p>
              </article>
            );
          })}
        </div>

        <article className="mt-5 rounded-2xl border border-slate-200 bg-white p-6">
          <h3 className="text-lg font-bold text-slate-900">
            8. Changes to These Terms
          </h3>

          <p className="mt-3 text-sm leading-8 text-slate-600">
            PixelMart may update these terms as the platform evolves.
            Material changes should be communicated appropriately, with
            an updated effective date.
          </p>
        </article>

        <article className="mt-5 rounded-2xl border border-slate-200 bg-white p-6">
          <h3 className="text-lg font-bold text-slate-900">
            9. Contact and Questions
          </h3>

          <p className="mt-3 text-sm leading-8 text-slate-600">
            If you have questions about these terms, please contact the
            PixelMart support team.
          </p>

          <Link
            href="/contact"
            className="mt-5 inline-flex items-center gap-2 font-semibold text-violet-600 hover:text-violet-700"
          >
            Contact Support
            <ArrowLeft className="rotate-180" size={16} />
          </Link>
        </article>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-200 bg-white px-5 py-7">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 text-sm text-slate-500">
          <Link href="/" className="font-bold text-slate-900">
            PixelMart
          </Link>

          <div className="flex gap-5">
            <Link href="/privacy" className="hover:text-violet-600">
              Privacy
            </Link>
            <Link href="/terms" className="font-semibold text-violet-600">
              Terms
            </Link>
            <Link href="/contact" className="hover:text-violet-600">
              Contact
            </Link>
          </div>
        </div>
      </footer>
    </main>
  );
}
