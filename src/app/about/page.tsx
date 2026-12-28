
import Link from "next/link";
import {
  ArrowRight,
  Sparkles,
  Target,
  Eye,
  ShieldCheck,
  Download,
  Users,
  Heart,
  Store,
} from "lucide-react";

const values = [
  {
    icon: ShieldCheck,
    title: "Trust & Security",
    description:
      "We aim to provide a secure and reliable marketplace for digital creators and customers.",
  },
  {
    icon: Heart,
    title: "Creator First",
    description:
      "We believe creators deserve a platform where their work can reach the right audience.",
  },
  {
    icon: Sparkles,
    title: "Quality Matters",
    description:
      "We want to make discovering useful, creative and quality digital products easier.",
  },
  {
    icon: Users,
    title: "Community",
    description:
      "We are building a welcoming marketplace where creators and customers grow together.",
  },
];

const features = [
  {
    icon: Store,
    title: "Creator Marketplace",
    description: "A place for creators to showcase and sell digital products.",
  },
  {
    icon: Download,
    title: "Instant Access",
    description: "A convenient digital product discovery and download experience.",
  },
  {
    icon: ShieldCheck,
    title: "Secure Experience",
    description: "Designed with account security and customer trust in mind.",
  },
];

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-white">
      {/* Navbar */}
      <header className="sticky top-0 z-50 border-b border-slate-100 bg-white/90 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4">
          <Link href="/" className="flex items-center gap-2 text-xl font-bold text-slate-900">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-violet-600 text-white">
              <Sparkles size={21} />
            </span>
            PixelMart
          </Link>

          <nav className="hidden items-center gap-8 text-sm font-medium text-slate-600 md:flex">
            <Link href="/" className="hover:text-violet-600">Home</Link>
            <Link href="/products" className="hover:text-violet-600">Explore</Link>
            <Link href="/categories" className="hover:text-violet-600">Categories</Link>
            <Link href="/about" className="text-violet-600">About</Link>
          </nav>

          <Link
            href="/register"
            className="rounded-xl bg-violet-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-violet-700"
          >
            Get Started
          </Link>
        </div>
      </header>

      {/* Hero */}
      <section className="relative overflow-hidden bg-slate-950 px-5 py-24 text-white">
        <div className="absolute -left-32 -top-32 h-96 w-96 rounded-full bg-violet-600/20 blur-3xl" />
        <div className="absolute -bottom-40 -right-20 h-96 w-96 rounded-full bg-indigo-500/20 blur-3xl" />

        <div className="relative mx-auto max-w-4xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-sm text-violet-200">
            <Sparkles size={15} />
            Get to Know PixelMart
          </span>

          <h1 className="mt-7 text-4xl font-bold leading-tight md:text-6xl">
            Empowering Creativity Through
            <span className="block text-violet-400">Digital Products.</span>
          </h1>

          <p className="mx-auto mt-7 max-w-2xl text-base leading-8 text-slate-300 md:text-lg">
            PixelMart is designed to connect digital creators with people
            looking for useful, creative and high-quality digital resources.
          </p>

          <Link
            href="/products"
            className="mt-9 inline-flex items-center gap-2 rounded-xl bg-violet-600 px-7 py-3.5 font-semibold text-white transition hover:bg-violet-700"
          >
            Explore Marketplace
            <ArrowRight size={18} />
          </Link>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="mx-auto grid max-w-7xl gap-7 px-5 py-20 md:grid-cols-2">
        <div className="rounded-3xl border border-violet-100 bg-violet-50/70 p-8 md:p-10">
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-violet-600 text-white">
            <Target size={27} />
          </div>

          <h2 className="mt-7 text-2xl font-bold text-slate-900">
            Our Mission
          </h2>

          <p className="mt-4 leading-8 text-slate-600">
            Our mission is to make digital products more accessible while
            helping creators showcase their skills, share their work and
            develop sustainable digital businesses.
          </p>
        </div>

        <div className="rounded-3xl border border-indigo-100 bg-indigo-50/70 p-8 md:p-10">
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-indigo-600 text-white">
            <Eye size={27} />
          </div>

          <h2 className="mt-7 text-2xl font-bold text-slate-900">
            Our Vision
          </h2>

          <p className="mt-4 leading-8 text-slate-600">
            We envision a creative digital ecosystem where talented people
            can connect with customers, discover opportunities and grow
            through digital innovation.
          </p>
        </div>
      </section>

      {/* Values */}
      <section className="bg-slate-50 px-5 py-20">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto mb-12 max-w-2xl text-center">
            <p className="text-sm font-bold uppercase tracking-widest text-violet-600">
              What We Believe
            </p>
            <h2 className="mt-3 text-3xl font-bold text-slate-900 md:text-4xl">
              Our Core Values
            </h2>
            <p className="mt-4 leading-7 text-slate-500">
              The principles that guide the experience we want to build.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((value) => {
              const Icon = value.icon;

              return (
                <article
                  key={value.title}
                  className="rounded-2xl border border-slate-200 bg-white p-7 transition hover:-translate-y-1 hover:shadow-lg"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-violet-100 text-violet-600">
                    <Icon size={23} />
                  </div>

                  <h3 className="mt-6 text-lg font-bold text-slate-900">
                    {value.title}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-slate-500">
                    {value.description}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Platform Features */}
      <section className="mx-auto max-w-7xl px-5 py-20">
        <div className="mb-12 text-center">
          <p className="text-sm font-bold uppercase tracking-widest text-violet-600">
            The PixelMart Experience
          </p>
          <h2 className="mt-3 text-3xl font-bold text-slate-900 md:text-4xl">
            Everything in One Place
          </h2>
        </div>

        <div className="grid gap-8 md:grid-cols-3">
          {features.map((feature) => {
            const Icon = feature.icon;

            return (
              <div key={feature.title} className="text-center">
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-violet-100 text-violet-600">
                  <Icon size={29} />
                </div>

                <h3 className="mt-5 text-xl font-bold text-slate-900">
                  {feature.title}
                </h3>

                <p className="mx-auto mt-3 max-w-xs text-sm leading-7 text-slate-500">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* CTA */}
      <section className="px-5 pb-20">
        <div className="mx-auto max-w-7xl rounded-3xl bg-gradient-to-r from-violet-700 to-indigo-700 px-6 py-16 text-center text-white">
          <h2 className="text-3xl font-bold md:text-4xl">
            Ready to Be Part of PixelMart?
          </h2>

          <p className="mx-auto mt-5 max-w-xl leading-7 text-indigo-100">
            Discover digital products or start sharing your creativity with
            the PixelMart community.
          </p>

          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link
              href="/products"
              className="rounded-xl bg-white px-6 py-3 font-semibold text-violet-700 hover:bg-indigo-50"
            >
              Explore Products
            </Link>

            <Link
              href="/become-seller"
              className="rounded-xl border border-white/40 px-6 py-3 font-semibold text-white hover:bg-white/10"
            >
              Become a Seller
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-200 bg-white px-5 py-7">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 text-sm text-slate-500">
          <Link href="/" className="font-bold text-slate-900">
            PixelMart
          </Link>
          <p>© 2026 PixelMart. All rights reserved.</p>
          <Link href="/contact" className="hover:text-violet-600">
            Contact Us
          </Link>
        </div>
      </footer>
    </main>
  );
}
