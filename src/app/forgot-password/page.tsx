
"use client";

import Link from "next/link";
import { useState } from "react";
import {
  ArrowLeft,
  Mail,
  LockKeyhole,
  ShieldCheck,
  CheckCircle2,
} from "lucide-react";
import BrandLogo from "@/components/brand/brand-logo";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!email.trim()) return;

    // Backend password reset integration will be added later.
    setSubmitted(true);
  };

  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-50 px-4 py-10">
      <div className="grid w-full max-w-5xl overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-xl md:grid-cols-2">

        {/* Left Panel */}
        <section className="relative hidden flex-col justify-between overflow-hidden bg-gradient-to-br from-violet-700 via-indigo-700 to-slate-950 p-10 text-white md:flex">
          <div className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-violet-400/20 blur-3xl" />
          <div className="absolute -bottom-24 -left-20 h-72 w-72 rounded-full bg-indigo-400/20 blur-3xl" />

          <Link
            href="/"
            aria-label="PixelMart home"
            className="relative z-10 inline-flex"
          >
            <BrandLogo theme="dark" size="md" />
          </Link>

          <div className="relative z-10">
            <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl border border-white/20 bg-white/10">
              <LockKeyhole size={32} />
            </div>

            <h1 className="text-4xl font-bold leading-tight">
              Your account security matters.
            </h1>

            <p className="mt-5 max-w-sm leading-7 text-indigo-100">
              We help you keep your account secure and get back to discovering
              amazing digital products.
            </p>
          </div>

          <p className="relative z-10 text-sm text-indigo-200">
            © 2026 PixelMart. All rights reserved.
          </p>
        </section>

        {/* Right Panel */}
        <section className="flex items-center justify-center p-7 sm:p-12">
          <div className="w-full max-w-md">

            <Link
              href="/login"
              className="mb-10 inline-flex items-center gap-2 text-sm font-medium text-slate-500 transition hover:text-violet-600"
            >
              <ArrowLeft size={16} />
              Back to Login
            </Link>

            {!submitted ? (
              <>
                <div className="mb-7 flex h-14 w-14 items-center justify-center rounded-2xl bg-violet-100 text-violet-700">
                  <Mail size={27} />
                </div>

                <h2 className="text-3xl font-bold tracking-tight text-slate-900">
                  Forgot password?
                </h2>

                <p className="mt-3 leading-7 text-slate-500">
                  No worries! Enter your registered email address and we will
                  help you reset your password.
                </p>

                <form onSubmit={handleSubmit} className="mt-8 space-y-5">
                  <div>
                    <label
                      htmlFor="email"
                      className="mb-2 block text-sm font-semibold text-slate-700"
                    >
                      Email Address
                    </label>

                    <div className="relative">
                      <Mail
                        size={18}
                        className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                      />

                      <input
                        id="email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@example.com"
                        required
                        className="h-12 w-full rounded-xl border border-slate-200 bg-white pl-11 pr-4 text-sm outline-none transition placeholder:text-slate-400 focus:border-violet-500 focus:ring-4 focus:ring-violet-500/10"
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="flex h-12 w-full items-center justify-center rounded-xl bg-violet-600 font-semibold text-white shadow-lg shadow-violet-600/20 transition hover:bg-violet-700"
                  >
                    Send Reset Instructions
                  </button>
                </form>
              </>
            ) : (
              <div className="py-8 text-center">
                <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
                  <CheckCircle2 size={34} />
                </div>

                <h2 className="text-2xl font-bold text-slate-900">
                  Request submitted
                </h2>

                <p className="mt-4 leading-7 text-slate-500">
                  Your password reset request has been submitted for:
                </p>

                <p className="mt-2 break-all font-semibold text-slate-800">
                  {email}
                </p>

                <p className="mt-4 text-sm text-slate-400">
                  This is currently a frontend demo. Email delivery will work
                  after backend integration.
                </p>

                <Link
                  href="/login"
                  className="mt-8 inline-flex h-12 w-full items-center justify-center rounded-xl bg-violet-600 font-semibold text-white transition hover:bg-violet-700"
                >
                  Back to Login
                </Link>
              </div>
            )}

            <div className="mt-10 flex items-center justify-center gap-2 text-xs text-slate-400">
              <ShieldCheck size={15} />
              Your information is kept secure.
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
