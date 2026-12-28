
"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Store,
  Sparkles,
  CheckCircle2,
  ShieldCheck,
  TrendingUp,
  Users,
  Wallet,
  Loader2,
  AlertCircle,
} from "lucide-react";
import apiRequest from "@/lib/api";

export default function BecomeSellerPage() {
  const [form, setForm] = useState({
    storeName: "",
    storeDescription: "",
  });

  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    setError("");
    setSubmitting(true);

    try {
      await apiRequest("/api/v1/sellers", {
        method: "POST",
        body: JSON.stringify({
          storeName: form.storeName.trim(),
          storeDescription: form.storeDescription.trim(),
        }),
      });

      setSubmitted(true);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Failed to submit seller application."
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <main className="min-h-screen bg-slate-50">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-5">
          <Link
            href="/"
            className="flex items-center gap-2 text-xl font-bold text-slate-900"
          >
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-violet-600 text-white">
              <Sparkles size={21} />
            </span>
            PixelMart
          </Link>

          <Link
            href="/dashboard"
            className="text-sm font-medium text-slate-600 hover:text-violet-600"
          >
            Back to Dashboard
          </Link>
        </div>
      </header>

      <section className="relative overflow-hidden bg-gradient-to-br from-violet-700 via-indigo-700 to-slate-950 px-5 py-16 text-white md:py-24">
        <div className="absolute -right-20 -top-20 h-80 w-80 rounded-full bg-violet-400/20 blur-3xl" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-12 md:grid-cols-2">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm">
              <Sparkles size={15} />
              Start your creator journey
            </span>

            <h1 className="mt-6 text-4xl font-bold leading-tight md:text-5xl">
              Turn Your Creativity Into a Digital Business.
            </h1>

            <p className="mt-6 max-w-xl leading-8 text-indigo-100">
              Share your digital products with a growing community. Build your
              store, reach new customers, and grow your creative business.
            </p>

            <div className="mt-9 grid grid-cols-2 gap-5">
              {[
                { icon: Users, title: "Global Audience" },
                { icon: Wallet, title: "Earn Revenue" },
                { icon: TrendingUp, title: "Grow Your Brand" },
                { icon: ShieldCheck, title: "Secure Platform" },
              ].map((item) => (
                <div key={item.title} className="flex items-center gap-3">
                  <div className="rounded-xl bg-white/10 p-3">
                    <item.icon size={20} />
                  </div>
                  <span className="text-sm font-medium">{item.title}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-3xl border border-white/15 bg-white/10 p-7 shadow-2xl backdrop-blur-xl md:p-9">
            {submitted ? (
              <div className="py-10 text-center">
                <CheckCircle2
                  size={55}
                  className="mx-auto text-emerald-300"
                />

                <h2 className="mt-5 text-2xl font-bold">
                  Application Submitted!
                </h2>

                <p className="mt-4 leading-7 text-indigo-100">
                  Your seller application has been successfully submitted.
                  Our admin team will review your application.
                </p>

                <p className="mt-3 text-sm font-semibold text-emerald-200">
                  Application Status: Pending
                </p>

                <Link
                  href="/dashboard"
                  className="mt-8 inline-flex rounded-xl bg-white px-6 py-3 font-semibold text-violet-700 hover:bg-indigo-50"
                >
                  Back to Dashboard
                </Link>
              </div>
            ) : (
              <>
                <div className="mb-7">
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-white/15">
                    <Store size={24} />
                  </div>

                  <h2 className="text-2xl font-bold">Create Your Store</h2>

                  <p className="mt-2 text-sm text-indigo-100">
                    Tell us about your digital business.
                  </p>
                </div>

                {error && (
                  <div className="mb-5 flex items-start gap-2 rounded-xl border border-red-300/30 bg-red-500/10 p-3 text-sm text-red-100">
                    <AlertCircle size={18} className="mt-0.5 shrink-0" />
                    <p>{error}</p>
                  </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-5">
                  <div>
                    <label className="mb-2 block text-sm font-medium">
                      Store Name
                    </label>

                    <input
                      required
                      minLength={3}
                      maxLength={50}
                      value={form.storeName}
                      onChange={(e) =>
                        setForm({
                          ...form,
                          storeName: e.target.value,
                        })
                      }
                      placeholder="Your creative store"
                      className="h-12 w-full rounded-xl border border-white/20 bg-white/10 px-4 text-white outline-none placeholder:text-indigo-200 focus:border-white"
                    />
                  </div>

                  <div>
                    <label className="mb-2 block text-sm font-medium">
                      Store Description
                    </label>

                    <textarea
                      required
                      minLength={10}
                      maxLength={500}
                      rows={4}
                      value={form.storeDescription}
                      onChange={(e) =>
                        setForm({
                          ...form,
                          storeDescription: e.target.value,
                        })
                      }
                      placeholder="Describe what digital products you plan to sell..."
                      className="w-full resize-none rounded-xl border border-white/20 bg-white/10 px-4 py-3 text-white outline-none placeholder:text-indigo-200 focus:border-white"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={submitting}
                    className="flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-white font-semibold text-violet-700 transition hover:bg-indigo-50 disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    {submitting ? (
                      <>
                        <Loader2 size={18} className="animate-spin" />
                        Submitting...
                      </>
                    ) : (
                      <>
                        Submit Seller Application
                        <CheckCircle2 size={18} />
                      </>
                    )}
                  </button>

                  <p className="text-center text-xs leading-5 text-indigo-200">
                    Your application will be reviewed by the PixelMart admin
                      team before seller access is granted.
                  </p>
                </form>
              </>
            )}
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-5 py-12 text-center">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm font-medium text-slate-500 hover:text-violet-600"
        >
          <ArrowLeft size={16} />
          Explore PixelMart
        </Link>
      </div>
    </main>
  );
}
