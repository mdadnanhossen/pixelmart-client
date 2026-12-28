
import Link from "next/link";
import {
  ArrowLeft,
  Cookie,
  ShieldCheck,
  Settings2,
  BarChart3,
  LockKeyhole,
  Info,
} from "lucide-react";
import Navbar from "@/components/layout/navbar";
import Footer from "@/components/layout/footer";

const cookieTypes = [
  {
    icon: ShieldCheck,
    title: "Essential Cookies",
    badge: "Required",
    description:
      "These cookies support essential platform functionality, such as authentication, account security, and session management.",
  },
  {
    icon: Settings2,
    title: "Preference Cookies",
    badge: "Optional",
    description:
      "These cookies can remember your preferences, such as display settings and other personalized choices.",
  },
  {
    icon: BarChart3,
    title: "Analytics Cookies",
    badge: "Optional",
    description:
      "These cookies may help us understand how visitors interact with PixelMart and identify opportunities to improve the platform.",
  },
];

export default function CookiePolicyPage() {
  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-white">
        <section className="relative overflow-hidden border-b border-violet-100 bg-gradient-to-br from-violet-50 via-white to-indigo-50">
          <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-violet-200/30 blur-3xl" />

          <div className="relative mx-auto max-w-5xl px-4 py-20 text-center sm:px-6">
            <Link
              href="/"
              className="mb-8 inline-flex items-center gap-2 text-sm font-medium text-gray-500 transition hover:text-violet-600"
            >
              <ArrowLeft size={16} />
              Back to Home
            </Link>

            <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-violet-100 text-violet-600">
              <Cookie size={30} />
            </div>

            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-violet-600">
              Privacy & Transparency
            </p>

            <h1 className="text-4xl font-bold tracking-tight text-gray-900 sm:text-5xl">
              Cookie Policy
            </h1>

            <p className="mx-auto mt-5 max-w-2xl text-base leading-8 text-gray-600">
              Learn how PixelMart may use cookies and similar
              technologies to support your experience and improve
              our digital marketplace.
            </p>

            <p className="mt-5 text-sm text-gray-400">
              Last updated: December 20, 2026
            </p>
          </div>
        </section>

        <section className="mx-auto max-w-5xl px-4 py-16 sm:px-6">
          <div className="mb-12 rounded-2xl border border-violet-100 bg-violet-50/60 p-6 sm:p-8">
            <div className="flex items-start gap-4">
              <Info
                size={25}
                className="mt-1 shrink-0 text-violet-600"
              />
              <div>
                <h2 className="text-lg font-bold text-gray-900">
                  What Are Cookies?
                </h2>
                <p className="mt-2 text-sm leading-7 text-gray-600">
                  Cookies are small data files that websites may
                  store on your device. They can help websites
                  remember information about your visit, maintain
                  sessions, and provide certain features.
                </p>
              </div>
            </div>
          </div>

          <div className="space-y-12">
            <section>
              <h2 className="mb-4 text-2xl font-bold text-gray-900">
                1. How We May Use Cookies
              </h2>
              <p className="leading-8 text-gray-600">
                PixelMart may use cookies and similar technologies
                to support authentication, maintain secure sessions,
                remember user preferences, and understand platform
                performance.
              </p>
            </section>

            <section>
              <h2 className="mb-6 text-2xl font-bold text-gray-900">
                2. Types of Cookies
              </h2>

              <div className="grid gap-5 md:grid-cols-3">
                {cookieTypes.map((item) => {
                  const Icon = item.icon;

                  return (
                    <div
                      key={item.title}
                      className="rounded-2xl border border-gray-200 bg-white p-6 transition hover:-translate-y-1 hover:border-violet-200 hover:shadow-lg"
                    >
                      <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-violet-50 text-violet-600">
                        <Icon size={22} />
                      </div>

                      <span className="rounded-full bg-violet-50 px-3 py-1 text-xs font-semibold text-violet-600">
                        {item.badge}
                      </span>

                      <h3 className="mt-4 font-bold text-gray-900">
                        {item.title}
                      </h3>

                      <p className="mt-3 text-sm leading-7 text-gray-600">
                        {item.description}
                      </p>
                    </div>
                  );
                })}
              </div>
            </section>

            <section>
              <h2 className="mb-4 text-2xl font-bold text-gray-900">
                3. Third-Party Cookies
              </h2>
              <p className="leading-8 text-gray-600">
                Certain integrated services, such as payment
                providers or analytics tools, may use their own
                cookies or similar technologies. Their use is
                governed by the respective providers' privacy
                policies and settings.
              </p>
            </section>

            <section>
              <div className="mb-4 flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-violet-50 text-violet-600">
                  <Settings2 size={22} />
                </div>

                <h2 className="text-2xl font-bold text-gray-900">
                  4. Managing Cookies
                </h2>
              </div>

              <p className="leading-8 text-gray-600">
                Most web browsers allow users to view, manage, block,
                or delete cookies through their privacy settings.
                You can adjust these settings according to your
                preferences.
              </p>

              <p className="mt-4 leading-8 text-gray-600">
                Please note that blocking essential cookies may
                affect features such as login, account sessions,
                and other core platform functionality.
              </p>
            </section>

            <section>
              <div className="mb-4 flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-violet-50 text-violet-600">
                  <LockKeyhole size={22} />
                </div>

                <h2 className="text-2xl font-bold text-gray-900">
                  5. Data & Security
                </h2>
              </div>

              <p className="leading-8 text-gray-600">
                Cookies do not automatically give PixelMart access
                to other information stored on your device. Any
                information collected through cookies should be
                handled according to our Privacy Policy and
                applicable data protection requirements.
              </p>

              <Link
                href="/privacy"
                className="mt-3 inline-flex font-semibold text-violet-600 hover:text-violet-700"
              >
                Read our Privacy Policy →
              </Link>
            </section>

            <section>
              <h2 className="mb-4 text-2xl font-bold text-gray-900">
                6. Changes to This Policy
              </h2>
              <p className="leading-8 text-gray-600">
                We may update this Cookie Policy when platform
                features or applicable requirements change.
                Any updated version will be published on this page.
              </p>
            </section>
          </div>

          <div className="mt-16 rounded-3xl border border-gray-200 bg-gray-50 p-8 text-center sm:p-10">
            <h2 className="text-2xl font-bold text-gray-900">
              Have Questions?
            </h2>

            <p className="mx-auto mt-3 max-w-xl text-sm leading-7 text-gray-600">
              Contact our support team if you have questions
              about cookies or how PixelMart handles information.
            </p>

            <Link
              href="/contact"
              className="mt-6 inline-flex items-center gap-2 rounded-xl bg-violet-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-violet-700"
            >
              Contact Support
            </Link>
          </div>

          <p className="mt-8 text-xs leading-6 text-gray-400">
            Project draft: This page describes possible cookie
            practices. Before production deployment, verify actual
            cookies used by Better Auth, payment integrations,
            analytics services, and other third-party tools.
          </p>
        </section>
      </main>

      <Footer />
    </>
  );
}
