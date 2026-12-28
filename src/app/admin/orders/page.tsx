
"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Search,
  ShoppingBag,
  Clock3,
  CheckCircle2,
  XCircle,
  Eye,
  X,
  PackageCheck,
  Truck,
} from "lucide-react";

type OrderStatus = "Pending" | "Processing" | "Completed" | "Cancelled";

type Order = {
  id: string;
  customer: string;
  email: string;
  product: string;
  amount: number;
  payment: string;
  status: OrderStatus;
  date: string;
};

const initialOrders: Order[] = [
  {
    id: "PM-2026-001",
    customer: "Rahim Ahmed",
    email: "rahim@example.com",
    product: "Modern Dashboard UI Kit",
    amount: 29,
    payment: "Paid",
    status: "Completed",
    date: "Dec 18, 2026",
  },
  {
    id: "PM-2026-002",
    customer: "Nusrat Jahan",
    email: "nusrat@example.com",
    product: "Creative Agency Website",
    amount: 39,
    payment: "Paid",
    status: "Processing",
    date: "Dec 18, 2026",
  },
  {
    id: "PM-2026-003",
    customer: "Sabbir Hossain",
    email: "sabbir@example.com",
    product: "Premium Icon Collection",
    amount: 19,
    payment: "Pending",
    status: "Pending",
    date: "Dec 17, 2026",
  },
  {
    id: "PM-2026-004",
    customer: "Ayesha Rahman",
    email: "ayesha@example.com",
    product: "Developer Portfolio Kit",
    amount: 25,
    payment: "Paid",
    status: "Cancelled",
    date: "Dec 16, 2026",
  },
  {
    id: "PM-2026-005",
    customer: "Tanvir Hasan",
    email: "tanvir@example.com",
    product: "Professional Font Bundle",
    amount: 15,
    payment: "Paid",
    status: "Completed",
    date: "Dec 15, 2026",
  },
];

const statusStyles: Record<OrderStatus, string> = {
  Pending: "bg-amber-50 text-amber-700",
  Processing: "bg-blue-50 text-blue-700",
  Completed: "bg-emerald-50 text-emerald-700",
  Cancelled: "bg-rose-50 text-rose-700",
};

export default function AdminOrdersPage() {
  const [orders, setOrders] = useState(initialOrders);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);

  const filteredOrders = useMemo(() => {
    return orders.filter((order) => {
      const query = search.toLowerCase();

      const matchesSearch =
        order.id.toLowerCase().includes(query) ||
        order.customer.toLowerCase().includes(query) ||
        order.email.toLowerCase().includes(query) ||
        order.product.toLowerCase().includes(query);

      const matchesStatus =
        statusFilter === "All" || order.status === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [orders, search, statusFilter]);

  const updateStatus = (id: string, status: OrderStatus) => {
    setOrders((current) =>
      current.map((order) =>
        order.id === id ? { ...order, status } : order,
      ),
    );

    setSelectedOrder(null);
  };

  const totalRevenue = orders
    .filter((order) => order.status === "Completed")
    .reduce((total, order) => total + order.amount, 0);

  const pendingCount = orders.filter(
    (order) => order.status === "Pending",
  ).length;

  const completedCount = orders.filter(
    (order) => order.status === "Completed",
  ).length;

  return (
    <main className="min-h-screen bg-slate-50 px-4 py-8 sm:px-6 lg:px-10">
      <div className="mx-auto max-w-7xl space-y-8">
        {/* Header */}
        <div>
          <Link
            href="/admin"
            className="mb-4 inline-flex items-center gap-2 text-sm text-slate-500 hover:text-violet-600"
          >
            <ArrowLeft size={16} />
            Back to Dashboard
          </Link>

          <h1 className="text-3xl font-bold tracking-tight text-slate-900">
            Order Management
          </h1>
          <p className="mt-2 text-sm text-slate-500">
            Monitor customer orders and manage their statuses.
          </p>
        </div>

        {/* Statistics */}
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <StatCard
            title="Total Orders"
            value={orders.length}
            icon={<ShoppingBag size={20} />}
            color="bg-violet-50 text-violet-600"
          />

          <StatCard
            title="Completed Orders"
            value={completedCount}
            icon={<CheckCircle2 size={20} />}
            color="bg-emerald-50 text-emerald-600"
          />

          <StatCard
            title="Pending Orders"
            value={pendingCount}
            icon={<Clock3 size={20} />}
            color="bg-amber-50 text-amber-600"
          />

          <StatCard
            title="Completed Revenue"
            value={`$${totalRevenue.toFixed(2)}`}
            icon={<PackageCheck size={20} />}
            color="bg-blue-50 text-blue-600"
          />
        </div>

        {/* Orders Table */}
        <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
          <div className="flex flex-col gap-4 border-b border-slate-100 p-5 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <h2 className="text-lg font-semibold text-slate-900">
                All Orders
              </h2>
              <p className="mt-1 text-sm text-slate-500">
                Search and review marketplace transactions.
              </p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row">
              <div className="relative">
                <Search
                  size={17}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                />
                <input
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search orders..."
                  className="h-11 w-full rounded-xl border border-slate-200 bg-slate-50 pl-10 pr-4 text-sm outline-none focus:border-violet-400 sm:w-64"
                />
              </div>

              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="h-11 rounded-xl border border-slate-200 bg-slate-50 px-4 text-sm text-slate-700 outline-none focus:border-violet-400"
              >
                <option value="All">All Status</option>
                <option value="Pending">Pending</option>
                <option value="Processing">Processing</option>
                <option value="Completed">Completed</option>
                <option value="Cancelled">Cancelled</option>
              </select>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[950px] text-left text-sm">
              <thead className="bg-slate-50 text-xs uppercase tracking-wider text-slate-500">
                <tr>
                  <th className="px-6 py-4 font-semibold">Order ID</th>
                  <th className="px-6 py-4 font-semibold">Customer</th>
                  <th className="px-6 py-4 font-semibold">Product</th>
                  <th className="px-6 py-4 font-semibold">Amount</th>
                  <th className="px-6 py-4 font-semibold">Payment</th>
                  <th className="px-6 py-4 font-semibold">Status</th>
                  <th className="px-6 py-4 font-semibold">Date</th>
                  <th className="px-6 py-4 text-right font-semibold">Action</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-slate-100">
                {filteredOrders.map((order) => (
                  <tr key={order.id} className="hover:bg-slate-50/80">
                    <td className="px-6 py-4 font-semibold text-violet-600">
                      {order.id}
                    </td>

                    <td className="px-6 py-4">
                      <p className="font-semibold text-slate-800">
                        {order.customer}
                      </p>
                      <p className="mt-1 text-xs text-slate-500">
                        {order.email}
                      </p>
                    </td>

                    <td className="px-6 py-4 text-slate-600">
                      {order.product}
                    </td>

                    <td className="px-6 py-4 font-semibold text-slate-800">
                      ${order.amount.toFixed(2)}
                    </td>

                    <td className="px-6 py-4">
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

                    <td className="px-6 py-4">
                      <span
                        className={`rounded-full px-3 py-1 text-xs font-semibold ${statusStyles[order.status]}`}
                      >
                        {order.status}
                      </span>
                    </td>

                    <td className="px-6 py-4 text-slate-500">
                      {order.date}
                    </td>

                    <td className="px-6 py-4 text-right">
                      <button
                        onClick={() => setSelectedOrder(order)}
                        title="View order"
                        className="rounded-lg border border-slate-200 p-2 text-slate-500 transition hover:border-violet-200 hover:bg-violet-50 hover:text-violet-600"
                      >
                        <Eye size={16} />
                      </button>
                    </td>
                  </tr>
                ))}

                {filteredOrders.length === 0 && (
                  <tr>
                    <td
                      colSpan={8}
                      className="px-6 py-16 text-center text-slate-500"
                    >
                      No orders found.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          <div className="border-t border-slate-100 px-6 py-4 text-sm text-slate-500">
            Showing {filteredOrders.length} of {orders.length} orders
          </div>
        </section>
      </div>

      {/* Order Details Modal */}
      {selectedOrder && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 p-4">
          <div className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-2xl">
            <div className="mb-5 flex items-start justify-between">
              <div>
                <h2 className="text-xl font-bold text-slate-900">
                  Order Details
                </h2>
                <p className="mt-1 text-sm text-slate-500">
                  {selectedOrder.id}
                </p>
              </div>

              <button
                onClick={() => setSelectedOrder(null)}
                className="rounded-lg p-2 text-slate-400 hover:bg-slate-100"
              >
                <X size={20} />
              </button>
            </div>

            <div className="space-y-4 rounded-xl bg-slate-50 p-4 text-sm">
              <Detail label="Customer" value={selectedOrder.customer} />
              <Detail label="Email" value={selectedOrder.email} />
              <Detail label="Product" value={selectedOrder.product} />
              <Detail
                label="Amount"
                value={`$${selectedOrder.amount.toFixed(2)}`}
              />
              <Detail label="Payment" value={selectedOrder.payment} />
              <Detail label="Order Date" value={selectedOrder.date} />
              <Detail label="Current Status" value={selectedOrder.status} />
            </div>

            <div className="mt-6">
              <p className="mb-3 text-sm font-semibold text-slate-700">
                Update Order Status
              </p>

              <div className="grid grid-cols-2 gap-2">
                <button
                  onClick={() =>
                    updateStatus(selectedOrder.id, "Pending")
                  }
                  className="rounded-xl border border-amber-200 px-3 py-3 text-sm font-semibold text-amber-700 hover:bg-amber-50"
                >
                  Pending
                </button>

                <button
                  onClick={() =>
                    updateStatus(selectedOrder.id, "Processing")
                  }
                  className="flex items-center justify-center gap-2 rounded-xl border border-blue-200 px-3 py-3 text-sm font-semibold text-blue-700 hover:bg-blue-50"
                >
                  <Truck size={16} />
                  Processing
                </button>

                <button
                  onClick={() =>
                    updateStatus(selectedOrder.id, "Completed")
                  }
                  className="flex items-center justify-center gap-2 rounded-xl border border-emerald-200 px-3 py-3 text-sm font-semibold text-emerald-700 hover:bg-emerald-50"
                >
                  <CheckCircle2 size={16} />
                  Completed
                </button>

                <button
                  onClick={() =>
                    updateStatus(selectedOrder.id, "Cancelled")
                  }
                  className="flex items-center justify-center gap-2 rounded-xl border border-rose-200 px-3 py-3 text-sm font-semibold text-rose-700 hover:bg-rose-50"
                >
                  <XCircle size={16} />
                  Cancelled
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}

function StatCard({
  title,
  value,
  icon,
  color,
}: {
  title: string;
  value: number | string;
  icon: React.ReactNode;
  color: string;
}) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="flex items-center justify-between">
        <p className="text-sm font-medium text-slate-500">{title}</p>
        <div className={`rounded-xl p-2.5 ${color}`}>{icon}</div>
      </div>
      <p className="mt-4 text-2xl font-bold tracking-tight text-slate-900">
        {value}
      </p>
    </div>
  );
}

function Detail({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between gap-4">
      <span className="text-slate-500">{label}</span>
      <span className="text-right font-medium text-slate-800">{value}</span>
    </div>
  );
}
