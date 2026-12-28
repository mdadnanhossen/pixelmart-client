
"use client";

import { useState } from "react";
import Link from "next/link";
import Navbar from "@/components/layout/navbar";
import Footer from "@/components/layout/footer";
import {
  ArrowLeft,
  CreditCard,
  LockKeyhole,
  ShieldCheck,
  ShoppingBag,
} from "lucide-react";

export default function CheckoutPage() {
  const [paymentMethod, setPaymentMethod] = useState("card");
  const [message, setMessage] = useState("");

  const subtotal = 87;
  const discount = 0;
  const total = subtotal - discount;

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setMessage(
      "Checkout UI is ready. Payment processing will be enabled after backend integration."
    );
  };

  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-slate-50 px-4 py-12">
        <div className="mx-auto max-w-6xl">
          <Link
            href="/cart"
            className="mb-8 inline-flex items-center gap-2 text-sm font-medium text-slate-500 transition hover:text-violet-600"
          >
            <ArrowLeft size={17} />
            Back to cart
          </Link>

          <div className="mb-10">
            <p className="mb-2 text-sm font-semibold uppercase tracking-wider text-violet-600">
              Secure Checkout
            </p>
            <h1 className="text-3xl font-bold tracking-tight text-slate-900 md:text-4xl">
              Complete Your Purchase
            </h1>
            <p className="mt-2 text-slate-500">
              You are just one step away from your digital products.
            </p>
          </div>

          <form
            onSubmit={handleSubmit}
            className="grid gap-8 lg:grid-cols-[1fr_380px]"
          >
            {/* Billing Information */}
            <div className="space-y-6">
              <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                <div className="mb-6 flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-violet-100 text-violet-600">
                    <ShoppingBag size={20} />
                  </div>
                  <div>
                    <h2 className="text-lg font-bold text-slate-900">
                      Billing Information
                    </h2>
                    <p className="text-sm text-slate-500">
                      Enter your billing details.
                    </p>
                  </div>
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label className="mb-2 block text-sm font-medium text-slate-700">
                      Full Name
                    </label>
                    <input
                      required
                      type="text"
                      placeholder="Your full name"
                      className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none transition focus:border-violet-500 focus:ring-2 focus:ring-violet-100"
                    />
                  </div>

                  <div>
                    <label className="mb-2 block text-sm font-medium text-slate-700">
                      Email Address
                    </label>
                    <input
                      required
                      type="email"
                      placeholder="you@example.com"
                      className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none transition focus:border-violet-500 focus:ring-2 focus:ring-violet-100"
                    />
                  </div>

                  <div>
                    <label className="mb-2 block text-sm font-medium text-slate-700">
                      Country
                    </label>
                    <input
                      required
                      type="text"
                      placeholder="Bangladesh"
                      className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none transition focus:border-violet-500 focus:ring-2 focus:ring-violet-100"
                    />
                  </div>

                  <div>
                    <label className="mb-2 block text-sm font-medium text-slate-700">
                      City
                    </label>
                    <input
                      required
                      type="text"
                      placeholder="Your city"
                      className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none transition focus:border-violet-500 focus:ring-2 focus:ring-violet-100"
                    />
                  </div>
                </div>
              </section>

              {/* Payment Method */}
              <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                <div className="mb-6">
                  <h2 className="text-lg font-bold text-slate-900">
                    Payment Method
                  </h2>
                  <p className="mt-1 text-sm text-slate-500">
                    Choose your preferred payment method.
                  </p>
                </div>

                <div className="space-y-3">
                  <button
                    type="button"
                    onClick={() => setPaymentMethod("card")}
                    className={`flex w-full items-center justify-between rounded-xl border p-4 text-left transition ${
                      paymentMethod === "card"
                        ? "border-violet-500 bg-violet-50"
                        : "border-slate-200 hover:border-violet-300"
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <CreditCard className="text-violet-600" size={22} />
                      <div>
                        <p className="font-semibold text-slate-900">
                          Credit / Debit Card
                        </p>
                        <p className="text-xs text-slate-500">
                          Pay securely with your card
                        </p>
                      </div>
                    </div>
                    <span
                      className={`h-4 w-4 rounded-full border-2 ${
                        paymentMethod === "card"
                          ? "border-violet-600 bg-violet-600 ring-2 ring-violet-200"
                          : "border-slate-300"
                      }`}
                    />
                  </button>

                  <button
                    type="button"
                    onClick={() => setPaymentMethod("mobile")}
                    className={`flex w-full items-center justify-between rounded-xl border p-4 text-left transition ${
                      paymentMethod === "mobile"
                        ? "border-violet-500 bg-violet-50"
                        : "border-slate-200 hover:border-violet-300"
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-pink-100 text-sm font-bold text-pink-600">
                        M
                      </div>
                      <div>
                        <p className="font-semibold text-slate-900">
                          Mobile Banking
                        </p>
                        <p className="text-xs text-slate-500">
                          Mobile payment integration coming soon
                        </p>
                      </div>
                    </div>
                    <span
                      className={`h-4 w-4 rounded-full border-2 ${
                        paymentMethod === "mobile"
                          ? "border-violet-600 bg-violet-600 ring-2 ring-violet-200"
                          : "border-slate-300"
                      }`}
                    />
                  </button>
                </div>

                <div className="mt-5 rounded-xl bg-slate-50 p-4">
                  <p className="text-sm text-slate-600">
                    {paymentMethod === "card"
                      ? "Card payment will be processed securely after payment gateway integration."
                      : "Mobile banking will be available after payment gateway integration."}
                  </p>
                </div>
              </section>
            </div>

            {/* Order Summary */}
            <aside className="h-fit rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <h2 className="mb-6 text-lg font-bold text-slate-900">
                Order Summary
              </h2>

              <div className="space-y-4">
                <div className="flex justify-between gap-3 text-sm">
                  <span className="text-slate-600">
                    Modern Dashboard UI Kit
                  </span>
                  <span className="font-semibold text-slate-900">$29.00</span>
                </div>

                <div className="flex justify-between gap-3 text-sm">
                  <span className="text-slate-600">
                    Creative Agency Website
                  </span>
                  <span className="font-semibold text-slate-900">$39.00</span>
                </div>

                <div className="flex justify-between gap-3 text-sm">
                  <span className="text-slate-600">
                    Premium Icon Collection
                  </span>
                  <span className="font-semibold text-slate-900">$19.00</span>
                </div>
              </div>

              <div className="my-6 border-t border-dashed border-slate-200" />

              <div className="space-y-3 text-sm">
                <div className="flex justify-between">
                  <span className="text-slate-500">Subtotal</span>
                  <span className="font-medium text-slate-900">
                    ${subtotal.toFixed(2)}
                  </span>
                </div>

                <div className="flex justify-between">
                  <span className="text-slate-500">Discount</span>
                  <span className="font-medium text-green-600">
                    -${discount.toFixed(2)}
                  </span>
                </div>
              </div>

              <div className="my-6 border-t border-slate-200" />

              <div className="flex items-center justify-between">
                <span className="font-bold text-slate-900">Total</span>
                <span className="text-2xl font-bold text-violet-600">
                  ${total.toFixed(2)}
                </span>
              </div>

              <button
                type="submit"
                className="mt-7 flex w-full items-center justify-center gap-2 rounded-xl bg-violet-600 py-3.5 font-semibold text-white shadow-lg shadow-violet-200 transition hover:bg-violet-700"
              >
                <LockKeyhole size={17} />
                Place Order
              </button>

              {message && (
                <p className="mt-4 rounded-lg bg-amber-50 p-3 text-xs leading-5 text-amber-800">
                  {message}
                </p>
              )}

              <div className="mt-5 flex items-center justify-center gap-2 text-xs text-slate-500">
                <ShieldCheck size={16} className="text-green-600" />
                Secure checkout experience
              </div>

              <p className="mt-4 text-center text-xs leading-5 text-slate-400">
                By placing your order, you agree to our Terms of Service and
                Privacy Policy.
              </p>
            </aside>
          </form>
        </div>
      </main>

      <Footer />
    </>
  );
}
