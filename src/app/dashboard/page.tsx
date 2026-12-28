"use client";

import Link from "next/link";
import Navbar from "@/components/layout/navbar";
import Footer from "@/components/layout/footer";
import {
  LayoutDashboard,
  ShoppingBag,
  Download,
  Heart,
  Store,
  ArrowUpRight,
  Package,
  Clock,
  Settings,
  UserRound,
} from "lucide-react";

const stats = [
  {
    title: "Total Purchases",
    value: "12",
    icon: ShoppingBag,
    color: "bg-violet-100 text-violet-600",
  },
  {
    title: "Available Downloads",
    value: "08",
    icon: Download,
    color: "bg-blue-100 text-blue-600",
  },
  {
    title: "Wishlist Items",
    value: "06",
    icon: Heart,
    color: "bg-pink-100 text-pink-600",
  },
  {
    title: "Total Spent",
    value: "$247",
    icon: Package,
    color: "bg-green-100 text-green-600",
  },
];

const recentOrders = [
  {
    name: "Modern Dashboard UI Kit",
    category: "UI Kits",
    date: "Dec 15, 2026",
    price: "$29.00",
    status: "Completed",
  },
  {
    name: "Creative Agency Website",
    category: "Templates",
    date: "Dec 12, 2026",
    price: "$39.00",
    status: "Completed",
  },
  {
    name: "Premium Icon Collection",
    category: "Graphics",
    date: "Dec 08, 2026",
    price: "$19.00",
    status: "Completed",
  },
];

export default function DashboardPage() {
  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-slate-50 px-4 py-10">
        <div className="mx-auto max-w-7xl">
          {/* Header */}
          <div className="mb-9 flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
            <div>
              <p className="mb-2 text-sm font-semibold text-violet-600">
                MY ACCOUNT
              </p>
              <h1 className="text-3xl font-bold tracking-tight text-slate-900">
                Dashboard Overview
              </h1>
              <p className="mt-2 text-sm text-slate-500">
                Manage your purchases, downloads and account activity.
              </p>
            </div>

            <Link
              href="/products"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-violet-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-violet-700"
            >
              Explore Products
              <ArrowUpRight size={17} />
            </Link>
          </div>

          {/* Dashboard Layout */}
          <div className="grid gap-6 lg:grid-cols-[250px_1fr]">
            {/* Sidebar */}
            <aside className="h-fit rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
              <div className="mb-5 flex items-center gap-3 border-b border-slate-100 px-2 pb-5">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-violet-100 text-lg font-bold text-violet-600">
                  U
                </div>
                <div>
                  <p className="font-semibold text-slate-900">User Account</p>
                  <p className="text-xs text-slate-500">Buyer Account</p>
                </div>
              </div>

              <nav className="space-y-1">
                <Link
                  href="/dashboard"
                  className="flex items-center gap-3 rounded-xl bg-violet-50 px-4 py-3 text-sm font-semibold text-violet-700"
                >
                  <LayoutDashboard size={18} />
                  Overview
                </Link>

                <Link
                  href="/dashboard/orders"
                  className="flex items-center gap-3 rounded-xl px-4 py-3 text-sm text-slate-600 transition hover:bg-slate-50"
                >
                  <ShoppingBag size={18} />
                  My Orders
                </Link>

                <Link
                  href="/dashboard/downloads"
                  className="flex items-center gap-3 rounded-xl px-4 py-3 text-sm text-slate-600 transition hover:bg-slate-50"
                >
                  <Download size={18} />
                  Downloads
                </Link>

                <Link
                  href="/dashboard/wishlist"
                  className="flex items-center gap-3 rounded-xl px-4 py-3 text-sm text-slate-600 transition hover:bg-slate-50"
                >
                  <Heart size={18} />
                  Wishlist
                </Link>

                <Link
                  href="/dashboard/profile"
                  className="flex items-center gap-3 rounded-xl px-4 py-3 text-sm text-slate-600 transition hover:bg-slate-50"
                >
                  <UserRound size={18} />
                  My Profile
                </Link>

                <Link
                  href="/dashboard/settings"
                  className="flex items-center gap-3 rounded-xl px-4 py-3 text-sm text-slate-600 transition hover:bg-slate-50"
                >
                  <Settings size={18} />
                  Settings
                </Link>
              </nav>

              <div className="mt-5 rounded-xl bg-gradient-to-br from-violet-600 to-indigo-700 p-4 text-white">
                <Store size={22} />
                <h3 className="mt-3 font-semibold">Become a Seller</h3>
                <p className="mt-1 text-xs leading-5 text-violet-100">
                  Start selling your digital products on PixelMart.
                </p>

                <Link
                  href="/become-seller"
                  className="mt-4 inline-flex items-center gap-1 text-xs font-bold"
                >
                  Get Started <ArrowUpRight size={14} />
                </Link>
              </div>
            </aside>

            {/* Main Content */}
            <div className="space-y-6">
              {/* Welcome */}
              <section className="rounded-2xl bg-gradient-to-r from-violet-600 to-indigo-700 p-6 text-white sm:p-8">
                <p className="text-sm text-violet-100">Welcome back!</p>
                <h2 className="mt-2 text-2xl font-bold">
                  Your creative journey starts here.
                </h2>
                <p className="mt-2 max-w-xl text-sm leading-6 text-violet-100">
                  Access your purchased products, manage downloads and explore
                  new digital resources.
                </p>
              </section>

              {/* Stats */}
              <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                {stats.map((stat) => {
                  const Icon = stat.icon;

                  return (
                    <div
                      key={stat.title}
                      className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
                    >
                      <div
                        className={`mb-4 flex h-11 w-11 items-center justify-center rounded-xl ${stat.color}`}
                      >
                        <Icon size={21} />
                      </div>
                      <p className="text-sm text-slate-500">{stat.title}</p>
                      <h3 className="mt-1 text-2xl font-bold text-slate-900">
                        {stat.value}
                      </h3>
                    </div>
                  );
                })}
              </section>

              {/* Recent Orders */}
              <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
                <div className="flex items-center justify-between border-b border-slate-100 p-5">
                  <div>
                    <h2 className="font-bold text-slate-900">Recent Orders</h2>
                    <p className="mt-1 text-xs text-slate-500">
                      Your latest purchases
                    </p>
                  </div>
                  <Link
                    href="/dashboard/orders"
                    className="text-sm font-semibold text-violet-600 hover:text-violet-700"
                  >
                    View All
                  </Link>
                </div>

                <div className="divide-y divide-slate-100">
                  {recentOrders.map((order) => (
                    <div
                      key={order.name}
                      className="flex flex-col gap-3 p-5 sm:flex-row sm:items-center sm:justify-between"
                    >
                      <div className="flex items-center gap-3">
                        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-violet-50 text-violet-600">
                          <Package size={20} />
                        </div>
                        <div>
                          <p className="text-sm font-semibold text-slate-900">
                            {order.name}
                          </p>
                          <p className="mt-1 text-xs text-slate-500">
                            {order.category} · {order.date}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center justify-between gap-4 sm:justify-end">
                        <span className="text-sm font-bold text-slate-900">
                          {order.price}
                        </span>
                        <span className="rounded-full bg-green-50 px-3 py-1 text-xs font-semibold text-green-700">
                          {order.status}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </section>

              {/* Quick Access */}
              <section className="grid gap-4 sm:grid-cols-2">
                <Link
                  href="/dashboard/downloads"
                  className="group rounded-2xl border border-slate-200 bg-white p-5 transition hover:border-violet-300 hover:shadow-sm"
                >
                  <Download className="mb-3 text-violet-600" size={24} />
                  <h3 className="font-bold text-slate-900">Your Downloads</h3>
                  <p className="mt-1 text-sm text-slate-500">
                    Access your purchased digital files.
                  </p>
                  <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-violet-600">
                    View Downloads <ArrowUpRight size={15} />
                  </span>
                </Link>

                <div className="rounded-2xl border border-slate-200 bg-white p-5">
                  <Clock className="mb-3 text-blue-600" size={24} />
                  <h3 className="font-bold text-slate-900">Account Activity</h3>
                  <p className="mt-1 text-sm text-slate-500">
                    Your purchase and account activity will appear here.
                  </p>
                </div>
              </section>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </>
  );
}
