
"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Search,
  CreditCard,
  Wallet,
  CheckCircle2,
  Clock3,
  XCircle,
  Eye,
  X,
  Download,
  Receipt,
} from "lucide-react";

type PaymentStatus = "Successful" | "Pending" | "Failed";

type Payment = {
  id: string;
  customer: string;
  email: string;
  orderId: string;
  method: string;
  amount: number;
  status: PaymentStatus;
  date: string;
};

const initialPayments: Payment[] = [
  {
    id: "TXN-2026-001",
    customer: "Rahim Ahmed",
    email: "rahim@example.com",
    orderId: "PM-2026-001",
    method: "Stripe",
    amount: 29,
    status: "Successful",
    date: "Dec 18, 2026",
  },
  {
    id: "TXN-2026-002",
    customer: "Nusrat Jahan",
    email: "nusrat@example.com",
    orderId: "PM-2026-002",
    method: "Stripe",
    amount: 39,
    status: "Successful",
    date: "Dec 18, 2026",
  },
  {
    id: "TXN-2026-003",
    customer: "Sabbir Hossain",
    email: "sabbir@example.com",
    orderId: "PM-2026-003",
    method: "SSLCommerz",
    amount: 19,
    status: "Pending",
    date: "Dec 17, 2026",
  },
  {
    id: "TXN-2026-004",
    customer: "Ayesha Rahman",
    email: "ayesha@example.com",
    orderId: "PM-2026-004",
    method: "Stripe",
    amount: 25,
    status: "Failed",
    date: "Dec 16, 2026",
  },
  {
    id: "TXN-2026-005",
    customer: "Tanvir Hasan",
    email: "tanvir@example.com",
    orderId: "PM-2026-005",
    method: "SSLCommerz",
    amount: 15,
    status: "Successful",
    date: "Dec 15, 2026",
  },
];

const statusStyles: Record<PaymentStatus, string> = {
  Successful: "bg-emerald-50 text-emerald-700",
  Pending: "bg-amber-50 text-amber-700",
  Failed: "bg-rose-50 text-rose-700",
};

export default function AdminPaymentsPage() {
  const [payments, setPayments] = useState(initialPayments);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [selectedPayment, setSelectedPayment] = useState<Payment | null>(null);

  const filteredPayments = useMemo(() => {
    const query = search.toLowerCase();

    return payments.filter((payment) => {
      const matchesSearch =
        payment.id.toLowerCase().includes(query) ||
        payment.orderId.toLowerCase().includes(query) ||
        payment.customer.toLowerCase().includes(query) ||
        payment.email.toLowerCase().includes(query);

      const matchesStatus =
        statusFilter === "All" || payment.status === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [payments, search, statusFilter]);

  const successfulPayments = payments.filter(
    (payment) => payment.status === "Successful",
  );

  const totalRevenue = successfulPayments.reduce(
    (sum, payment) => sum + payment.amount,
    0,
  );

  const pendingAmount = payments
    .filter((payment) => payment.status === "Pending")
    .reduce((sum, payment) => sum + payment.amount, 0);

  const failedCount = payments.filter(
    (payment) => payment.status === "Failed",
  ).length;

  const exportPayments = () => {
    const headers = [
      "Transaction ID",
      "Customer",
      "Email",
      "Order ID",
      "Method",
      "Amount",
      "Status",
      "Date",
    ];

    const rows = filteredPayments.map((payment) => [
      payment.id,
      payment.customer,
      payment.email,
      payment.orderId,
      payment.method,
      payment.amount.toFixed(2),
      payment.status,
      payment.date,
    ]);

    const csv = [headers, ...rows]
      .map((row) =>
        row
          .map((value) => `"${String(value).replace(/"/g, '""')}"`)
          .join(","),
      )
      .join("\n");

    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");

    anchor.href = url;
    anchor.download = "pixelmart-payments.csv";
    anchor.click();

    URL.revokeObjectURL(url);
  };

  const updateStatus = (id: string, status: PaymentStatus) => {
    setPayments((current) =>
      current.map((payment) =>
        payment.id === id ? { ...payment, status } : payment,
      ),
    );

    setSelectedPayment(null);
  };

  return (
    <main className="min-h-screen bg-slate-50 px-4 py-8 sm:px-6 lg:px-10">
      <div className="mx-auto max-w-7xl space-y-8">
        {/* Header */}
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <Link
              href="/admin"
              className="mb-4 inline-flex items-center gap-2 text-sm text-slate-500 hover:text-violet-600"
            >
              <ArrowLeft size={16} />
              Back to Dashboard
            </Link>

            <h1 className="text-3xl font-bold tracking-tight text-slate-900">
              Payment Management
            </h1>
            <p className="mt-2 text-sm text-slate-500">
              Monitor transactions, revenue and payment activity.
            </p>
          </div>

          <button
            onClick={exportPayments}
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-slate-700 shadow-sm transition hover:bg-slate-50"
          >
            <Download size={17} />
            Export CSV
          </button>
        </div>

        {/* Stats */}
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <StatCard
            title="Total Revenue"
            value={`$${totalRevenue.toFixed(2)}`}
            icon={<Wallet size={20} />}
            color="bg-emerald-50 text-emerald-600"
          />

          <StatCard
            title="Successful Payments"
            value={successfulPayments.length}
            icon={<CheckCircle2 size={20} />}
            color="bg-violet-50 text-violet-600"
          />

          <StatCard
            title="Pending Amount"
            value={`$${pendingAmount.toFixed(2)}`}
            icon={<Clock3 size={20} />}
            color="bg-amber-50 text-amber-600"
          />

          <StatCard
            title="Failed Payments"
            value={failedCount}
            icon={<XCircle size={20} />}
            color="bg-rose-50 text-rose-600"
          />
        </div>

        {/* Transactions */}
        <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
          <div className="flex flex-col gap-4 border-b border-slate-100 p-5 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <h2 className="text-lg font-semibold text-slate-900">
                Transactions
              </h2>
              <p className="mt-1 text-sm text-slate-500">
                Review payment records and transaction details.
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
                  placeholder="Search transactions..."
                  className="h-11 w-full rounded-xl border border-slate-200 bg-slate-50 pl-10 pr-4 text-sm outline-none focus:border-violet-400 sm:w-64"
                />
              </div>

              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="h-11 rounded-xl border border-slate-200 bg-slate-50 px-4 text-sm outline-none focus:border-violet-400"
              >
                <option value="All">All Status</option>
                <option value="Successful">Successful</option>
                <option value="Pending">Pending</option>
                <option value="Failed">Failed</option>
              </select>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[950px] text-left text-sm">
              <thead className="bg-slate-50 text-xs uppercase tracking-wider text-slate-500">
                <tr>
                  <th className="px-6 py-4 font-semibold">Transaction</th>
                  <th className="px-6 py-4 font-semibold">Customer</th>
                  <th className="px-6 py-4 font-semibold">Order ID</th>
                  <th className="px-6 py-4 font-semibold">Method</th>
                  <th className="px-6 py-4 font-semibold">Amount</th>
                  <th className="px-6 py-4 font-semibold">Status</th>
                  <th className="px-6 py-4 font-semibold">Date</th>
                  <th className="px-6 py-4 text-right font-semibold">Action</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-slate-100">
                {filteredPayments.map((payment) => (
                  <tr key={payment.id} className="hover:bg-slate-50/80">
                    <td className="px-6 py-4 font-semibold text-violet-600">
                      {payment.id}
                    </td>

                    <td className="px-6 py-4">
                      <p className="font-semibold text-slate-800">
                        {payment.customer}
                      </p>
                      <p className="mt-1 text-xs text-slate-500">
                        {payment.email}
                      </p>
                    </td>

                    <td className="px-6 py-4 text-slate-600">
                      {payment.orderId}
                    </td>

                    <td className="px-6 py-4 text-slate-600">
                      <span className="inline-flex items-center gap-2">
                        <CreditCard size={16} />
                        {payment.method}
                      </span>
                    </td>

                    <td className="px-6 py-4 font-semibold text-slate-800">
                      ${payment.amount.toFixed(2)}
                    </td>

                    <td className="px-6 py-4">
                      <span
                        className={`rounded-full px-3 py-1 text-xs font-semibold ${statusStyles[payment.status]}`}
                      >
                        {payment.status}
                      </span>
                    </td>

                    <td className="px-6 py-4 text-slate-500">
                      {payment.date}
                    </td>

                    <td className="px-6 py-4 text-right">
                      <button
                        onClick={() => setSelectedPayment(payment)}
                        title="View transaction"
                        className="rounded-lg border border-slate-200 p-2 text-slate-500 hover:border-violet-200 hover:bg-violet-50 hover:text-violet-600"
                      >
                        <Eye size={16} />
                      </button>
                    </td>
                  </tr>
                ))}

                {filteredPayments.length === 0 && (
                  <tr>
                    <td
                      colSpan={8}
                      className="px-6 py-16 text-center text-slate-500"
                    >
                      No transactions found.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          <div className="border-t border-slate-100 px-6 py-4 text-sm text-slate-500">
            Showing {filteredPayments.length} of {payments.length} transactions
          </div>
        </section>
      </div>

      {/* Payment Details Modal */}
      {selectedPayment && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 p-4">
          <div className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-2xl">
            <div className="mb-5 flex items-center justify-between">
              <div>
                <h2 className="text-xl font-bold text-slate-900">
                  Transaction Details
                </h2>
                <p className="mt-1 text-sm text-slate-500">
                  {selectedPayment.id}
                </p>
              </div>

              <button
                onClick={() => setSelectedPayment(null)}
                className="rounded-lg p-2 text-slate-400 hover:bg-slate-100"
              >
                <X size={20} />
              </button>
            </div>

            <div className="space-y-4 rounded-xl bg-slate-50 p-4 text-sm">
              <Detail label="Customer" value={selectedPayment.customer} />
              <Detail label="Email" value={selectedPayment.email} />
              <Detail label="Order ID" value={selectedPayment.orderId} />
              <Detail label="Payment Method" value={selectedPayment.method} />
              <Detail
                label="Amount"
                value={`$${selectedPayment.amount.toFixed(2)}`}
              />
              <Detail label="Date" value={selectedPayment.date} />
              <Detail label="Status" value={selectedPayment.status} />
            </div>

            {selectedPayment.status !== "Successful" && (
              <div className="mt-6">
                <p className="mb-3 text-sm font-semibold text-slate-700">
                  Update Demo Status
                </p>

                <div className="flex flex-col gap-2 sm:flex-row">
                  <button
                    onClick={() =>
                      updateStatus(selectedPayment.id, "Successful")
                    }
                    className="flex-1 rounded-xl bg-emerald-600 px-4 py-3 text-sm font-semibold text-white hover:bg-emerald-700"
                  >
                    Mark Successful
                  </button>

                  <button
                    onClick={() =>
                      updateStatus(selectedPayment.id, "Failed")
                    }
                    className="flex-1 rounded-xl border border-rose-200 px-4 py-3 text-sm font-semibold text-rose-600 hover:bg-rose-50"
                  >
                    Mark Failed
                  </button>
                </div>
              </div>
            )}

            <div className="mt-5 flex items-center gap-2 text-xs text-slate-400">
              <Receipt size={15} />
              Demo transaction record — not a real payment confirmation.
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
      <p className="mt-4 text-2xl font-bold text-slate-900">{value}</p>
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
