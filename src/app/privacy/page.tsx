
import Link from "next/link";
import {
  ArrowLeft,
  ShieldCheck,
  LockKeyhole,
  Database,
  Eye,
  UserCheck,
  Mail,
  Sparkles,
} from "lucide-react";

const sections = [
  {
    icon: Database,
    title: "1. Information We Collect",
    content:
      "PixelMart may collect account information such as your name, email address, and profile details. We may also collect information related to purchases, seller applications, and platform activity when those features are used.",
  },
  {
    icon: Eye,
    title: "2. How We Use Your Information",
    content:
      "Information may be used to manage accounts, provide marketplace services, process orders, support users, improve platform functionality, and maintain platform security.",
  },
  {
    icon: LockKeyhole,
    title: "3. Data Security",
    content:
      "We aim to protect user information through appropriate technical and organizational safeguards. However, no internet-based system can guarantee absolute security.",
  },
  {
    icon: UserCheck,
    title: "4. Information Sharing",
    content:
      "Personal information should only be shared when necessary to provide platform services, comply with applicable legal obligations, or protect the rights and security of users and PixelMart.",
  },
  {
    icon: ShieldCheck,
    title: "5. Your Privacy Choices",
    content:
      "Users may request access to, correction of, or deletion of their personal information, subject to applicable legal requirements and platform obligations.",
  },
];

export default function PrivacyPage() {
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
      <section className="bg-gradient-to-br from-violet-700 to-indigo-900 px-5 py-16 text-center text-white">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl border border-white/20 bg-white/10">
          <ShieldCheck size={34} />
        </div>

        <h1 className="mt-6 text-4xl font-bold md:text-5xl">
          Privacy Policy
        </h1>

        <p className="mx-auto mt-5 max-w-2xl leading-7 text-indigo-100">
          Your privacy matters. Learn how PixelMart intends to collect, use
          and protect information when you use our platform.
        </p>

        <p className="mt-5 text-sm text-indigo-200">
          Last updated: December 19, 2026
        </p>
      </section>

      {/* Content */}
      <section className="mx-auto max-w-4xl px-5 py-16">
        <div className="rounded-2xl border border-violet-100 bg-violet-50 p-6">
          <h2 className="font-bold text-violet-900">
            Important Notice
          </h2>
          <p className="mt-2 text-sm leading-7 text-violet-800">
            This is a draft privacy policy for the PixelMart project. It
            should be reviewed and adapted to the actual data practices,
            payment providers, hosting services and applicable laws before
            the platform is publicly launched.
          </p>
        </div>

        <div className="mt-10 space-y-6">
          <div>
            <h2 className="text-xl font-bold text-slate-900">
              Introduction
            </h2>
            <p className="mt-3 leading-8 text-slate-600">
              This Privacy Policy explains the intended approach of PixelMart
              toward handling information associated with the use of its
              digital product marketplace. By using the platform, you should
              review this policy and understand its terms.
            </p>
          </div>

          {sections.map((section) => {
            const Icon = section.icon;

            return (
              <article
                key={section.title}
                className="rounded-2xl border border-slate-200 bg-white p-6"
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-violet-100 text-violet-600">
                    <Icon size={21} />
                  </div>

                  <h2 className="text-lg font-bold text-slate-900">
                    {section.title}
                  </h2>
                </div>

                <p className="mt-4 text-sm leading-8 text-slate-600">
                  {section.content}
                </p>
              </article>
            );
          })}

          <article className="rounded-2xl border border-slate-200 bg-white p-6">
            <h2 className="text-lg font-bold text-slate-900">
              6. Cookies and Similar Technologies
            </h2>
            <p className="mt-3 text-sm leading-8 text-slate-600">
              PixelMart may use cookies or similar technologies to support
              authentication, maintain sessions and improve the user
              experience. Actual cookie usage should be documented according
              to the implemented application.
            </p>
          </article>

          <article className="rounded-2xl border border-slate-200 bg-white p-6">
            <h2 className="text-lg font-bold text-slate-900">
              7. Changes to This Policy
            </h2>
            <p className="mt-3 text-sm leading-8 text-slate-600">
              This policy may be updated when platform features, data
              practices or legal requirements change. Updated versions should
              include a revised effective date.
            </p>
          </article>
        </div>

        {/* Contact */}
        <div className="mt-10 rounded-2xl bg-slate-900 p-7 text-white">
          <div className="flex items-center gap-3">
            <Mail size={23} className="text-violet-400" />
            <h2 className="text-xl font-bold">Privacy Questions?</h2>
          </div>

          <p className="mt-3 text-sm leading-7 text-slate-300">
            If you have questions about this draft policy, contact the
            PixelMart support team.
          </p>

          <Link
            href="/contact"
            className="mt-5 inline-flex items-center rounded-xl bg-violet-600 px-5 py-3 text-sm font-semibold text-white hover:bg-violet-700"
          >
            Contact Us
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-200 bg-white px-5 py-7">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 text-sm text-slate-500">
          <Link href="/" className="font-bold text-slate-900">
            PixelMart
          </Link>

          <div className="flex gap-5">
            <Link href="/privacy" className="text-violet-600">
              Privacy
            </Link>
            <Link href="/terms" className="hover:text-violet-600">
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
