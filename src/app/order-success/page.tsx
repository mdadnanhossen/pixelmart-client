
import Link from "next/link";
import Navbar from "@/components/layout/navbar";
import Footer from "@/components/layout/footer";
import {
  Check,
  Download,
  ArrowRight,
  PackageCheck,
  ShoppingBag,
} from "lucide-react";

export default function OrderSuccessPage() {
  return (
    <>
      <Navbar />

      <main className="flex min-h-[75vh] items-center justify-center bg-slate-50 px-4 py-16">
        <div className="w-full max-w-xl rounded-3xl border border-slate-200 bg-white p-8 text-center shadow-sm sm:p-12">
          <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-green-100">
            <div className="flex h-14 w-14 items-center justify-center rounded-full bg-green-500 text-white">
              <Check size={32} strokeWidth={3} />
            </div>
          </div>

          <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-green-600">
            Order Confirmation
          </p>

          <h1 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            Thank You for Your Purchase!
          </h1>

          <p className="mx-auto mt-4 max-w-md text-sm leading-7 text-slate-500">
            Your order has been placed successfully. Your digital products
            will be available in your account after payment confirmation.
          </p>

          <div className="my-8 rounded-2xl bg-slate-50 p-5 text-left">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-violet-100 text-violet-600">
                <PackageCheck size={22} />
              </div>
              <div>
                <p className="font-semibold text-slate-900">
                  Order received
                </p>
                <p className="text-xs text-slate-500">
                  Payment confirmation is pending integration.
                </p>
              </div>
            </div>

            <div className="my-4 border-t border-slate-200" />

            <div className="flex items-center justify-between text-sm">
              <span className="text-slate-500">Order status</span>
              <span className="rounded-full bg-amber-100 px-3 py-1 text-xs font-semibold text-amber-700">
                Pending
              </span>
            </div>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row">
            <Link
              href="/products"
              className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-violet-600 px-5 py-3.5 text-sm font-semibold text-white transition hover:bg-violet-700"
            >
              <ShoppingBag size={17} />
              Explore Products
            </Link>

            <Link
              href="/dashboard"
              className="flex flex-1 items-center justify-center gap-2 rounded-xl border border-slate-200 px-5 py-3.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
            >
              My Dashboard
              <ArrowRight size={17} />
            </Link>
          </div>

          <p className="mt-7 flex items-center justify-center gap-2 text-xs text-slate-400">
            <Download size={14} />
            Your purchased downloads will appear in your dashboard.
          </p>
        </div>
      </main>

      <Footer />
    </>
  );
}
