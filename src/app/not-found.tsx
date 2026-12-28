
import Link from "next/link";
import {
  ArrowLeft,
  Home,
  Search,
  Compass,
} from "lucide-react";
import BrandLogo from "@/components/brand/brand-logo";

export default function NotFound() {
  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-gradient-to-br from-violet-50 via-white to-indigo-50 px-4 py-16">
      <div className="absolute -left-24 -top-24 h-80 w-80 rounded-full bg-violet-200/30 blur-3xl" />
      <div className="absolute -bottom-24 -right-24 h-80 w-80 rounded-full bg-indigo-200/30 blur-3xl" />

      <div className="relative w-full max-w-2xl text-center">
        <Link
          href="/"
          aria-label="PixelMart home"
          className="mb-12 inline-flex"
        >
          <BrandLogo theme="light" size="lg" />
        </Link>

        <div className="relative mx-auto mb-8 flex h-56 w-56 items-center justify-center sm:h-64 sm:w-64">
          <div className="absolute inset-0 rounded-full border border-violet-200 border-dashed" />
          <div className="absolute inset-5 rounded-full bg-violet-100/70" />

          <div className="relative flex flex-col items-center">
            <Compass size={75} className="text-violet-600" />
            <span className="mt-2 text-6xl font-black tracking-tighter text-violet-600">
              404
            </span>
          </div>

          <span className="absolute right-2 top-10 h-4 w-4 rounded-full bg-indigo-400" />
          <span className="absolute bottom-8 left-1 h-3 w-3 rounded-full bg-violet-400" />
        </div>

        <p className="mb-3 text-sm font-bold uppercase tracking-[0.25em] text-violet-600">
          Page Not Found
        </p>

        <h1 className="text-3xl font-extrabold tracking-tight text-gray-900 sm:text-5xl">
          Oops! You lost your way.
        </h1>

        <p className="mx-auto mt-5 max-w-lg text-base leading-8 text-gray-500">
          The page you're looking for doesn't exist, may have
          been moved, or is temporarily unavailable.
        </p>

        <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
          <Link
            href="/"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-violet-600 px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-violet-200 transition hover:-translate-y-0.5 hover:bg-violet-700"
          >
            <Home size={17} />
            Back to Home
          </Link>

          <Link
            href="/products"
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-gray-200 bg-white px-7 py-3.5 text-sm font-semibold text-gray-700 transition hover:border-violet-200 hover:bg-violet-50 hover:text-violet-600"
          >
            <Search size={17} />
            Explore Products
          </Link>
        </div>

        <Link
          href="/"
          className="mt-8 inline-flex items-center gap-2 text-sm font-medium text-gray-400 transition hover:text-violet-600"
        >
          <ArrowLeft size={15} />
          Return to the main page
        </Link>

        <p className="mt-14 text-xs text-gray-400">
          © 2026 PixelMart. All rights reserved.
        </p>
      </div>
    </main>
  );
}
