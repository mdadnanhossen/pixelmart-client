"use client";

import Link from "next/link";
import {
  ArrowLeft,
  TrendingUp,
  TrendingDown,
  DollarSign,
  ShoppingBag,
  Eye,
  Users,
  Download,
  ArrowUpRight,
} from "lucide-react";
import Navbar from "@/components/layout/navbar";
import Footer from "@/components/layout/footer";

const monthlySales = [
  { month: "Jan", sales: 35 },
  { month: "Feb", sales: 55 },
  { month: "Mar", sales: 42 },
  { month: "Apr", sales: 75 },
  { month: "May", sales: 60 },
  { month: "Jun", sales: 90 },
  { month: "Jul", sales: 70 },
  { month: "Aug", sales: 100 },
  { month: "Sep", sales: 82 },
  { month: "Oct", sales: 115 },
  { month: "Nov", sales: 95 },
  { month: "Dec", sales: 130 },
];

const topProducts = [
  {
    name: "Premium Icon Collection",
    category: "Graphics",
    sales: 210,
    revenue: "$3,990",
    percentage: 90,
  },
  {
    name: "Modern Dashboard UI Kit",
    category: "UI Kits",
    sales: 124,
    revenue: "$3,596",
    percentage: 70,
  },
  {
    name: "Creative Agency Website",
    category: "Templates",
    sales: 86,
    revenue: "$3,354",
    percentage: 55,
  },
  {
    name: "Developer Portfolio Kit",
    category: "Templates",
    sales: 64,
    revenue: "$1,600",
    percentage: 40,
  },
];

export default function SellerAnalyticsPage() {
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
          <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <p className="mb-2 text-sm font-semibold text-violet-600">
                SELLER CENTER
              </p>
              <h1 className="text-3xl font-bold tracking-tight text-slate-900">
                Store Analytics
              </h1>
              <p className="mt-2 text-slate-500">
                Understand your store performance and growth.
              </p>
            </div>

            <button
              onClick={() =>
                alert("Analytics export will be implemented later.")
              }
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-slate-600 hover:bg-slate-50"
            >
              <Download size={17} />
              Export Report
            </button>
          </div>

          {/* Overview Cards */}
          <div className="mb-8 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
            {[
              {
                title: "Total Revenue",
                value: "$4,280",
                change: "+12.8%",
                icon: DollarSign,
                positive: true,
              },
              {
                title: "Total Sales",
                value: "576",
                change: "+8.4%",
                icon: ShoppingBag,
                positive: true,
              },
              {
                title: "Product Views",
                value: "12,840",
                change: "+18.2%",
                icon: Eye,
                positive: true,
              },
              {
                title: "Customers",
                value: "428",
                change: "+5.6%",
                icon: Users,
                positive: true,
              },
            ].map((item) => (
              <div
                key={item.title}
                className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
              >
                <div className="mb-5 flex items-center justify-between">
                  <span className="text-sm font-medium text-slate-500">
                    {item.title}
                  </span>
                  <div className="rounded-xl bg-violet-50 p-3 text-violet-600">
                    <item.icon size={20} />
                  </div>
                </div>

                <h2 className="text-2xl font-bold text-slate-900">
                  {item.value}
                </h2>

                <div className="mt-3 flex items-center gap-2">
                  <span className="flex items-center gap-1 text-xs font-semibold text-emerald-600">
                    <TrendingUp size={14} />
                    {item.change}
                  </span>
                  <span className="text-xs text-slate-400">
                    vs previous month
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* Sales Chart */}
          <section className="mb-8 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <div className="mb-8 flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
              <div>
                <h2 className="text-lg font-bold text-slate-900">
                  Sales Overview
                </h2>
                <p className="mt-1 text-sm text-slate-500">
                  Monthly sales performance throughout the year.
                </p>
              </div>

              <span className="rounded-lg bg-violet-50 px-3 py-2 text-xs font-semibold text-violet-700">
                2026 Overview
              </span>
            </div>

            <div className="flex h-64 items-end gap-2 border-b border-l border-slate-100 px-2 pb-0 pt-4 sm:gap-4 sm:px-5">
              {monthlySales.map((item) => (
                <div
                  key={item.month}
                  className="group flex h-full min-w-0 flex-1 flex-col items-center justify-end gap-2"
                >
                  <span className="text-[10px] font-semibold text-slate-400 opacity-0 transition group-hover:opacity-100 sm:text-xs">
                    {item.sales}
                  </span>

                  <div
                    style={{ height: `${(item.sales / 140) * 85}%` }}
                    className="w-full max-w-10 rounded-t-lg bg-gradient-to-t from-violet-700 to-violet-400 transition-all duration-300 group-hover:from-indigo-700 group-hover:to-indigo-400"
                  />

                  <span className="text-[10px] text-slate-500 sm:text-xs">
                    {item.month}
                  </span>
                </div>
              ))}
            </div>
          </section>

          {/* Top Products */}
          <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <div className="mb-6">
              <h2 className="text-lg font-bold text-slate-900">
                Top Performing Products
              </h2>
              <p className="mt-1 text-sm text-slate-500">
                Your best-selling digital products.
              </p>
            </div>

            <div className="space-y-6">
              {topProducts.map((product, index) => (
                <div key={product.name}>
                  <div className="mb-3 flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-violet-50 text-sm font-bold text-violet-600">
                        0{index + 1}
                      </div>

                      <div>
                        <h3 className="text-sm font-semibold text-slate-800">
                          {product.name}
                        </h3>
                        <p className="text-xs text-slate-400">
                          {product.category} · {product.sales} sales
                        </p>
                      </div>
                    </div>

                    <p className="text-sm font-bold text-slate-900">
                      {product.revenue}
                    </p>
                  </div>

                  <div className="h-2 overflow-hidden rounded-full bg-slate-100">
                    <div
                      style={{ width: `${product.percentage}%` }}
                      className="h-full rounded-full bg-gradient-to-r from-violet-600 to-indigo-500"
                    />
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Growth Note */}
          <div className="mt-8 flex items-start gap-3 rounded-2xl border border-violet-100 bg-violet-50 p-5">
            <ArrowUpRight
              size={22}
              className="shrink-0 text-violet-600"
            />
            <div>
              <h3 className="font-semibold text-slate-900">
                Keep growing your store
              </h3>
              <p className="mt-1 text-sm leading-6 text-slate-600">
                Monitor your best-performing products and keep your product
                listings updated to improve your store performance.
              </p>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </>
  );
}