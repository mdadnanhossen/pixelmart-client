"use client";

import Link from "next/link";
import {
  ArrowLeft,
  Wallet,
  TrendingUp,
  Clock,
  Download,
  ArrowUpRight,
  ArrowDownLeft,
  CreditCard,
} from "lucide-react";
import Navbar from "@/components/layout/navbar";
import Footer from "@/components/layout/footer";

const transactions = [
  {
    id: "TXN-1001",
    product: "Modern Dashboard UI Kit",
    customer: "Alex Morgan",
    date: "Dec 18, 2026",
    amount: 29,
    status: "Completed",
  },
  {
    id: "TXN-1002",
    product: "Creative Agency Website",
    customer: "Sarah Wilson",
    date: "Dec 17, 2026",
    amount: 39,
    status: "Completed",
  },
  {
    id: "TXN-1003",
    product: "Premium Icon Collection",
    customer: "James Carter",
    date: "Dec 16, 2026",
    amount: 19,
    status: "Pending",
  },
  {
    id: "TXN-1004",
    product: "Developer Portfolio Kit",
    customer: "Emily Davis",
    date: "Dec 14, 2026",
    amount: 25,
    status: "Completed",
  },
  {
    id: "TXN-1005",
    product: "Premium Font Bundle",
    customer: "Daniel Brown",
    date: "Dec 12, 2026",
    amount: 15,
    status: "Refunded",
  },
];

export default function SellerEarningsPage() {
  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-slate-50 px-4 py-10">
        <div className="mx-auto max-w-7xl">
          <Link
            href="/seller"
            className="mb-6 inline-flex items-center gap-2 text-sm font-medium text-slate-500 hover:text-violet-600"
          >
            <ArrowLeft size={16} />
            Back to Dashboard
          </Link>

          {/* Header */}
          <div className="mb-8">
            <p className="mb-2 text-sm font-semibold text-violet-600">
              SELLER CENTER
            </p>
            <h1 className="text-3xl font-bold tracking-tight text-slate-900">
              Earnings & Payments
            </h1>
            <p className="mt-2 text-slate-500">
              Track your revenue and manage your earnings.
            </p>
          </div>

          {/* Balance Card */}
          <div className="mb-8 overflow-hidden rounded-3xl bg-gradient-to-br from-violet-700 via-indigo-700 to-slate-900 p-7 text-white shadow-xl sm:p-9">
            <div className="flex flex-col justify-between gap-8 sm:flex-row sm:items-center">
              <div>
                <div className="mb-3 flex items-center gap-2 text-sm text-violet-200">
                  <Wallet size={18} />
                  Total Available Balance
                </div>

                <h2 className="text-4xl font-bold tracking-tight sm:text-5xl">
                  $3,840.00
                </h2>

                <p className="mt-3 text-sm text-violet-200">
                  Your demo seller account balance
                </p>
              </div>

              <button
                type="button"
                onClick={() =>
                  alert("Payout functionality will be connected later.")
                }
                className="inline-flex items-center justify-center gap-2 self-start rounded-xl bg-white px-5 py-3 text-sm font-bold text-violet-700 transition hover:bg-violet-50 sm:self-center"
              >
                <CreditCard size={18} />
                Request Payout
              </button>
            </div>

            <div className="mt-8 grid gap-4 border-t border-white/15 pt-6 sm:grid-cols-2">
              <div>
                <p className="text-sm text-violet-200">
                  Total Lifetime Earnings
                </p>
                <p className="mt-1 text-2xl font-bold">$4,280.00</p>
              </div>

              <div>
                <p className="text-sm text-violet-200">
                  Pending Balance
                </p>
                <p className="mt-1 text-2xl font-bold">$440.00</p>
              </div>
            </div>
          </div>

          {/* Stats */}
          <div className="mb-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <div className="mb-4 flex items-center justify-between">
                <span className="text-sm text-slate-500">
                  This Month
                </span>
                <TrendingUp className="text-emerald-500" size={21} />
              </div>
              <h3 className="text-2xl font-bold text-slate-900">
                $1,240.00
              </h3>
              <p className="mt-2 text-xs text-emerald-600">
                Monthly earnings overview
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <div className="mb-4 flex items-center justify-between">
                <span className="text-sm text-slate-500">
                  Completed Sales
                </span>
                <ArrowUpRight className="text-violet-600" size={21} />
              </div>
              <h3 className="text-2xl font-bold text-slate-900">
                186
              </h3>
              <p className="mt-2 text-xs text-slate-500">
                Successful product purchases
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <div className="mb-4 flex items-center justify-between">
                <span className="text-sm text-slate-500">
                  Pending Payments
                </span>
                <Clock className="text-amber-500" size={21} />
              </div>
              <h3 className="text-2xl font-bold text-slate-900">
                $440.00
              </h3>
              <p className="mt-2 text-xs text-amber-600">
                Awaiting payment settlement
              </p>
            </div>
          </div>

          {/* Transactions */}
          <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
            <div className="flex flex-col justify-between gap-4 border-b border-slate-100 p-5 sm:flex-row sm:items-center">
              <div>
                <h2 className="text-lg font-bold text-slate-900">
                  Transaction History
                </h2>
                <p className="mt-1 text-sm text-slate-500">
                  Recent sales and payment activities.
                </p>
              </div>

              <button
                type="button"
                onClick={() =>
                  alert("Export functionality will be added later.")
                }
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-600 transition hover:bg-slate-50"
              >
                <Download size={16} />
                Export History
              </button>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full min-w-[750px] text-left">
                <thead className="bg-slate-50 text-xs uppercase tracking-wider text-slate-500">
                  <tr>
                    <th className="px-6 py-4 font-semibold">
                      Transaction
                    </th>
                    <th className="px-6 py-4 font-semibold">
                      Customer
                    </th>
                    <th className="px-6 py-4 font-semibold">
                      Date
                    </th>
                    <th className="px-6 py-4 font-semibold">
                      Amount
                    </th>
                    <th className="px-6 py-4 font-semibold">
                      Status
                    </th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-slate-100">
                  {transactions.map((transaction) => (
                    <tr
                      key={transaction.id}
                      className="transition hover:bg-slate-50"
                    >
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <div className="rounded-xl bg-violet-50 p-3 text-violet-600">
                            <ArrowDownLeft size={18} />
                          </div>
                          <div>
                            <p className="text-sm font-semibold text-slate-800">
                              {transaction.product}
                            </p>
                            <p className="mt-1 text-xs text-slate-400">
                              {transaction.id}
                            </p>
                          </div>
                        </div>
                      </td>

                      <td className="px-6 py-4 text-sm text-slate-600">
                        {transaction.customer}
                      </td>

                      <td className="px-6 py-4 text-sm text-slate-500">
                        {transaction.date}
                      </td>

                      <td className="px-6 py-4 text-sm font-bold text-slate-900">
                        ${transaction.amount.toFixed(2)}
                      </td>

                      <td className="px-6 py-4">
                        <span
                          className={`rounded-full px-3 py-1 text-xs font-semibold ${
                            transaction.status === "Completed"
                              ? "bg-emerald-50 text-emerald-700"
                              : transaction.status === "Pending"
                                ? "bg-amber-50 text-amber-700"
                                : "bg-red-50 text-red-700"
                          }`}
                        >
                          {transaction.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="border-t border-slate-100 px-6 py-4 text-sm text-slate-500">
              Showing {transactions.length} demo transactions
            </div>
          </section>
        </div>
      </main>

      <Footer />
    </>
  );
}
