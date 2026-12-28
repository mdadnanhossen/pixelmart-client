
import Link from "next/link";
import Navbar from "@/components/layout/navbar";
import Footer from "@/components/layout/footer";
import {
  ArrowLeft,
  ArrowUpRight,
  Package,
  Search,
  ShoppingBag,
} from "lucide-react";

const orders = [
  {
    id: "PM-2026-001",
    name: "Modern Dashboard UI Kit",
    category: "UI Kits",
    date: "Dec 15, 2026",
    amount: "$29.00",
    status: "Completed",
  },
  {
    id: "PM-2026-002",
    name: "Creative Agency Website",
    category: "Templates",
    date: "Dec 12, 2026",
    amount: "$39.00",
    status: "Completed",
  },
  {
    id: "PM-2026-003",
    name: "Premium Icon Collection",
    category: "Graphics",
    date: "Dec 08, 2026",
    amount: "$19.00",
    status: "Pending",
  },
  {
    id: "PM-2026-004",
    name: "Developer Portfolio Kit",
    category: "Templates",
    date: "Dec 05, 2026",
    amount: "$25.00",
    status: "Completed",
  },
];

export default function OrdersPage() {
  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-slate-50 px-4 py-10">
        <div className="mx-auto max-w-6xl">
          <Link
            href="/dashboard"
            className="mb-7 inline-flex items-center gap-2 text-sm font-medium text-slate-500 hover:text-violet-600"
          >
            <ArrowLeft size={17} />
            Back to Dashboard
          </Link>

          <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <p className="mb-2 text-sm font-semibold uppercase tracking-wider text-violet-600">
                PURCHASE HISTORY
              </p>
              <h1 className="text-3xl font-bold tracking-tight text-slate-900">
                My Orders
              </h1>
              <p className="mt-2 text-sm text-slate-500">
                View and manage your digital product purchases.
              </p>
            </div>

            <Link
              href="/products"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-violet-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-violet-700"
            >
              <ShoppingBag size={17} />
              Explore Products
            </Link>
          </div>

          {/* Summary */}
          <div className="mb-6 grid gap-4 sm:grid-cols-3">
            <div className="rounded-2xl border border-slate-200 bg-white p-5">
              <p className="text-sm text-slate-500">Total Orders</p>
              <h2 className="mt-2 text-2xl font-bold text-slate-900">04</h2>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-5">
              <p className="text-sm text-slate-500">Completed Orders</p>
              <h2 className="mt-2 text-2xl font-bold text-green-600">03</h2>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-5">
              <p className="text-sm text-slate-500">Total Purchase</p>
              <h2 className="mt-2 text-2xl font-bold text-violet-600">
                $112.00
              </h2>
            </div>
          </div>

          {/* Orders List */}
          <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
            <div className="flex flex-col justify-between gap-4 border-b border-slate-100 p-5 sm:flex-row sm:items-center">
              <div>
                <h2 className="font-bold text-slate-900">Order History</h2>
                <p className="mt-1 text-xs text-slate-500">
                  Your recent transactions
                </p>
              </div>

              <div className="relative">
                <Search
                  size={17}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                />
                <input
                  type="text"
                  placeholder="Search orders..."
                  className="w-full rounded-xl border border-slate-200 py-2.5 pl-10 pr-4 text-sm outline-none focus:border-violet-500 sm:w-64"
                />
              </div>
            </div>

            <div className="divide-y divide-slate-100">
              {orders.map((order) => (
                <div
                  key={order.id}
                  className="flex flex-col gap-4 p-5 transition hover:bg-slate-50 sm:flex-row sm:items-center sm:justify-between"
                >
                  <div className="flex items-center gap-4">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-violet-50 text-violet-600">
                      <Package size={23} />
                    </div>

                    <div>
                      <h3 className="text-sm font-bold text-slate-900">
                        {order.name}
                      </h3>
                      <p className="mt-1 text-xs text-slate-500">
                        {order.id} · {order.category}
                      </p>
                      <p className="mt-1 text-xs text-slate-400">
                        {order.date}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between gap-4 sm:justify-end">
                    <div>
                      <p className="text-sm font-bold text-slate-900">
                        {order.amount}
                      </p>
                      <span
                        className={`mt-1 inline-block rounded-full px-3 py-1 text-xs font-semibold ${
                          order.status === "Completed"
                            ? "bg-green-50 text-green-700"
                            : "bg-amber-50 text-amber-700"
                        }`}
                      >
                        {order.status}
                      </span>
                    </div>

                    <Link
                      href="/dashboard/downloads"
                      aria-label={`View downloads for ${order.name}`}
                      className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-slate-500 transition hover:border-violet-300 hover:text-violet-600"
                    >
                      <ArrowUpRight size={18} />
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>
      </main>

      <Footer />
    </>
  );
}
