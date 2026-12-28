
"use client";

import { useEffect } from "react";
import Link from "next/link";
import {
  AlertTriangle,
  RefreshCw,
  Home,
  LifeBuoy,
} from "lucide-react";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("PixelMart application error:", error);
  }, [error]);

  return (
    <main className="flex min-h-screen items-center justify-center bg-gradient-to-br from-violet-50 via-white to-indigo-50 px-4 py-16">
      <div className="w-full max-w-xl rounded-3xl border border-gray-100 bg-white p-8 text-center shadow-xl shadow-violet-100/50 sm:p-12">
        <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-red-50 text-red-500">
          <AlertTriangle size={32} />
        </div>

        <p className="text-sm font-bold uppercase tracking-[0.2em] text-red-500">
          Something Went Wrong
        </p>

        <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-gray-900">
          We hit an unexpected error.
        </h1>

        <p className="mt-4 text-sm leading-7 text-gray-500">
          Something went wrong while loading this page.
          Please try again. Your experience matters to us.
        </p>

        {error.digest && (
          <p className="mt-4 text-xs text-gray-400">
            Error reference: {error.digest}
          </p>
        )}

        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <button
            onClick={() => reset()}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-violet-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-violet-200 transition hover:bg-violet-700"
          >
            <RefreshCw size={17} />
            Try Again
          </button>

          <Link
            href="/"
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-gray-200 px-6 py-3 text-sm font-semibold text-gray-700 transition hover:bg-gray-50"
          >
            <Home size={17} />
            Back to Home
          </Link>
        </div>

        <div className="mt-8 border-t border-gray-100 pt-6">
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 text-sm font-medium text-gray-500 transition hover:text-violet-600"
          >
            <LifeBuoy size={16} />
            Contact Support
          </Link>
        </div>

        <p className="mt-8 text-xs text-gray-400">
          © 2026 PixelMart. All rights reserved.
        </p>
      </div>
    </main>
  );
}
