"use client";

import Link from "next/link";
import { useState } from "react";
import {
  ArrowLeft,
  Search,
  ShoppingBag,
  DollarSign,
  Clock,
  CheckCircle2,
  Package,
  Filter,
  Eye,
} from "lucide-react";

const orders = [
  {
    id: "PM-2026-001",
    customer: "Alex Morgan",
    email: "alex@example.com",
    product: "Modern Dashboard UI Kit",
    date: "Dec 19, 2026",
    amount: 29,
    payment: "Paid",
    status: "Completed",
  },
  {
    id: "PM-2026-002",
    customer: "Sarah Johnson",
    email: "sarah@example.com",
    product: "Creative Agency Website",
    date: "Dec 18, 2026",
    amount: 39,
    payment: "Paid",
    status: "Processing",
  },
  {
    id: "PM-2026-003",
    customer: "Daniel Smith",
    email: "daniel@example.com",
    product: "Premium Icon Collection",
    date: "Dec 17, 2026",
    amount: 19,
    payment: "Pending",
    status: "Pending",
  },
  {
    id: "PM-2026-004",
    customer: "Emily Brown",
    email: "emily@example.com",
    product: "Developer Portfolio Kit",
    date: "Dec 15, 2026",
    amount: 25,
    payment: "Paid",
    status: "Completed",
  },
  {
    id: "PM-2026-005",
    customer: "Michael Wilson",
    email: "michael@example.com",
    product: "Font Bundle Pro",
    date: "Dec 14, 2026",
    amount: 15,
    payment: "Paid",
    status: "Cancelled",
  },
];

export default function SellerOrdersPage() {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");

  const filteredOrders = orders.filter((order) => {
    const matchesSearch =
      order.id.toLowerCase().includes(search.toLowerCase()) ||
      order.customer.toLowerCase().includes(search.toLowerCase()) ||
      order.product.toLowerCase().includes(search.toLowerCase());

    const matchesStatus =
      statusFilter === "all" ||
      order.status.toLowerCase() === statusFilter;

    return matchesSearch && matchesStatus;
  });

  const paidOrders = orders.filter(
    (order) => order.payment === "Paid"
  );

  const totalRevenue = paidOrders.reduce(
    (sum, order) => sum + order.amount,
    0
  );

  const getStatusStyle = (status: string) => {
    switch (status) {
      case "Completed":
        return "bg-emerald-50 text-emerald-700";
      case "Processing":
        return "bg-blue-50 text-blue-700";
      case "Pending":
        return "bg-amber-50 text-amber-700";
      case "Cancelled":
        return "bg-red-50 text-red-700";
      default:
        return "bg-gray-100 text-gray-600";
    }
  };

  return (
    <main className="min-h-screen bg-slate-50">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <Link
          href="/seller"
          className="mb-6 inline-flex items-center gap-2 text-sm font-medium text-gray-500 hover:text-violet-600"
        >
          <ArrowLeft size={16} />
          Back to Dashboard
        </Link>

        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold tracking-tight text-gray-900">
            Orders Management
          </h1>
          <p className="mt-2 text-sm text-gray-500">
            Track customer purchases and manage your orders.
          </p>
        </div>

        {/* Stats */}
        <div className="mb-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            {
              label: "Total Orders",
              value: orders.length,
              icon: ShoppingBag,
              color: "bg-violet-100 text-violet-600",
            },
            {
              label: "Total Revenue",
              value: `$${totalRevenue}`,
              icon: DollarSign,
              color: "bg-emerald-100 text-emerald-600",
            },
            {
              label: "Pending Orders",
              value: orders.filter((o) => o.status === "Pending").length,
              icon: Clock,
              color: "bg-amber-100 text-amber-600",
            },
            {
              label: "Completed Orders",
              value: orders.filter((o) => o.status === "Completed").length,
              icon: CheckCircle2,
              color: "bg-blue-100 text-blue-600",
            },
          ].map((stat) => {
            const Icon = stat.icon;

            return (
              <div
                key={stat.label}
                className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm"
              >
                <div
                  className={`mb-4 flex h-11 w-11 items-center justify-center rounded-xl ${stat.color}`}
                >
                  <Icon size={21} />
                </div>
                <p className="text-sm text-gray-500">{stat.label}</p>
                <h2 className="mt-1 text-2xl font-bold text-gray-900">
                  {stat.value}
                </h2>
              </div>
            );
          })}
        </div>

        {/* Orders Table */}
        <section className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm sm:p-7">
          <div className="mb-6">
            <h2 className="text-xl font-bold text-gray-900">
              All Orders
            </h2>
            <p className="mt-1 text-sm text-gray-500">
              View and track your customer orders.
            </p>
          </div>

          {/* Search and Filter */}
          <div className="mb-6 flex flex-col gap-3 sm:flex-row">
            <div className="relative flex-1">
              <Search
                size={18}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
              />
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search order, customer or product..."
                className="w-full rounded-xl border border-gray-200 py-3 pl-10 pr-4 text-sm outline-none focus:border-violet-500 focus:ring-2 focus:ring-violet-100"
              />
            </div>

            <div className="relative">
              <Filter
                size={16}
                className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
              />
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="w-full appearance-none rounded-xl border border-gray-200 bg-white py-3 pl-9 pr-8 text-sm outline-none focus:border-violet-500 sm:w-48"
              >
                <option value="all">All Status</option>
                <option value="pending">Pending</option>
                <option value="processing">Processing</option>
                <option value="completed">Completed</option>
                <option value="cancelled">Cancelled</option>
              </select>
            </div>
          </div>

          {/* Table */}
          <div className="overflow-x-auto">
            <table className="w-full min-w-[850px] text-left">
              <thead>
                <tr className="border-b border-gray-100 text-xs uppercase tracking-wider text-gray-400">
                  <th className="px-4 py-4 font-semibold">Order ID</th>
                  <th className="px-4 py-4 font-semibold">Customer</th>
                  <th className="px-4 py-4 font-semibold">Product</th>
                  <th className="px-4 py-4 font-semibold">Date</th>
                  <th className="px-4 py-4 font-semibold">Amount</th>
                  <th className="px-4 py-4 font-semibold">Payment</th>
                  <th className="px-4 py-4 font-semibold">Status</th>
                </tr>
              </thead>

              <tbody>
                {filteredOrders.length > 0 ? (
                  filteredOrders.map((order) => (
                    <tr
                      key={order.id}
                      className="border-b border-gray-50 text-sm transition hover:bg-slate-50"
                    >
                      <td className="px-4 py-5 font-semibold text-violet-600">
                        {order.id}
                      </td>

                      <td className="px-4 py-5">
                        <p className="font-semibold text-gray-900">
                          {order.customer}
                        </p>
                        <p className="mt-1 text-xs text-gray-400">
                          {order.email}
                        </p>
                      </td>

                      <td className="px-4 py-5 text-gray-700">
                        {order.product}
                      </td>

                      <td className="px-4 py-5 text-gray-500">
                        {order.date}
                      </td>

                      <td className="px-4 py-5 font-semibold text-gray-900">
                        ${order.amount}
                      </td>

                      <td className="px-4 py-5">
                        <span
                          className={`rounded-full px-3 py-1 text-xs font-semibold ${
                            order.payment === "Paid"
                              ? "bg-emerald-50 text-emerald-700"
                              : "bg-amber-50 text-amber-700"
                          }`}
                        >
                          {order.payment}
                        </span>
                      </td>

                      <td className="px-4 py-5">
                        <span
                          className={`rounded-full px-3 py-1 text-xs font-semibold ${getStatusStyle(
                            order.status
                          )}`}
                        >
                          {order.status}
                        </span>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td
                      colSpan={7}
                      className="py-12 text-center text-sm text-gray-500"
                    >
                      <Package
                        size={30}
                        className="mx-auto mb-2 text-gray-300"
                      />
                      No orders found.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          <p className="mt-5 text-sm text-gray-500">
            Showing {filteredOrders.length} of {orders.length} orders
          </p>
        </section>
      </div>
    </main>
  );
}