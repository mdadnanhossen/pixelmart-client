
"use client";

import { useEffect } from "react";
import {
  AlertOctagon,
  RefreshCw,
  Home,
} from "lucide-react";
import BrandLogo from "@/components/brand/brand-logo";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("PixelMart global error:", error);
  }, [error]);

  return (
    <html lang="en">
      <body>
        <main className="flex min-h-screen items-center justify-center bg-gradient-to-br from-violet-50 via-white to-indigo-50 px-4 py-16">
          <div className="w-full max-w-xl rounded-3xl border border-gray-100 bg-white p-8 text-center shadow-xl shadow-violet-100/50 sm:p-12">
            <div className="mx-auto mb-7 flex h-16 w-16 items-center justify-center rounded-2xl bg-red-50 text-red-500">
              <AlertOctagon size={32} />
            </div>

            <div className="mb-6 flex justify-center">
              <BrandLogo theme="light" size="md" />
            </div>

            <p className="text-sm font-bold uppercase tracking-[0.2em] text-red-500">
              Critical Application Error
            </p>

            <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-gray-900">
              Something went wrong!
            </h1>

            <p className="mt-4 text-sm leading-7 text-gray-500">
              We encountered an unexpected application error.
              Please try reloading the application.
            </p>

            {error.digest && (
              <p className="mt-4 text-xs text-gray-400">
                Reference: {error.digest}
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

              <a
                href="/"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-gray-200 px-6 py-3 text-sm font-semibold text-gray-700 transition hover:bg-gray-50"
              >
                <Home size={17} />
                Go Home
              </a>
            </div>

            <p className="mt-10 text-xs text-gray-400">
              © 2026 PixelMart. All rights reserved.
            </p>
          </div>
        </main>
      </body>
    </html>
  );
}
