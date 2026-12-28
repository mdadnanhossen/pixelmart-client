
"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  BarChart3,
  TrendingUp,
  DollarSign,
  ShoppingBag,
  Users,
  Download,
  CalendarDays,
  Package,
} from "lucide-react";

const monthlyData = [
  { month: "Jan", revenue: 1800, sales: 42 },
  { month: "Feb", revenue: 2400, sales: 55 },
  { month: "Mar", revenue: 2100, sales: 48 },
  { month: "Apr", revenue: 3200, sales: 72 },
  { month: "May", revenue: 2900, sales: 65 },
  { month: "Jun", revenue: 3800, sales: 84 },
  { month: "Jul", revenue: 3500, sales: 79 },
  { month: "Aug", revenue: 4200, sales: 96 },
  { month: "Sep", revenue: 3900, sales: 88 },
  { month: "Oct", revenue: 4800, sales: 108 },
  { month: "Nov", revenue: 5200, sales: 116 },
  { month: "Dec", revenue: 6100, sales: 135 },
];

const topProducts = [
  { name: "Modern Dashboard UI Kit", category: "UI Kits", sales: 124, revenue: 3596 },
  { name: "Creative Agency Website", category: "Templates", sales: 98, revenue: 3822 },
  { name: "Premium Icon Collection", category: "Graphics", sales: 86, revenue: 1634 },
  { name: "Developer Portfolio Kit", category: "Templates", sales: 72, revenue: 1800 },
];

export default function AdminReportsPage() {
  const [period, setPeriod] = useState("12 Months");

  const maxRevenue = Math.max(...monthlyData.map((item) => item.revenue));

  const exportReport = () => {
    const rows = [
      ["Month", "Revenue (USD)", "Sales"],
      ...monthlyData.map((item) => [
        item.month,
        item.revenue.toString(),
        item.sales.toString(),
      ]),
    ];

    const csv = rows
      .map((row) => row.map((cell) => `"${cell}"`).join(","))
      .join("\n");

    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "pixelmart-admin-report.csv";
    link.click();

    URL.revokeObjectURL(url);
  };

  return (
    <main className="min-h-screen bg-gray-50 px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <Link
          href="/admin"
          className="mb-6 inline-flex items-center gap-2 text-sm font-medium text-gray-500 hover:text-violet-600"
        >
          <ArrowLeft size={17} />
          Back to Dashboard
        </Link>

        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-violet-100 text-violet-600">
              <BarChart3 size={24} />
            </div>
            <h1 className="text-3xl font-bold text-gray-900">
              Reports & Analytics
            </h1>
            <p className="mt-2 text-gray-500">
              Monitor marketplace performance and business growth.
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <select
              value={period}
              onChange={(e) => setPeriod(e.target.value)}
              className="rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm outline-none focus:border-violet-500"
            >
              <option>12 Months</option>
              <option>6 Months</option>
              <option>30 Days</option>
              <option>7 Days</option>
            </select>

            <button
              onClick={exportReport}
              className="inline-flex items-center gap-2 rounded-xl bg-violet-600 px-4 py-3 text-sm font-semibold text-white hover:bg-violet-700"
            >
              <Download size={17} />
              Export CSV
            </button>
          </div>
        </div>

        <div className="mb-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <StatCard
            title="Total Revenue"
            value="$43,900"
            growth="+12.8%"
            icon={<DollarSign />}
          />
          <StatCard
            title="Total Orders"
            value="988"
            growth="+8.4%"
            icon={<ShoppingBag />}
          />
          <StatCard
            title="Active Customers"
            value="2,480"
            growth="+15.2%"
            icon={<Users />}
          />
          <StatCard
            title="Products Sold"
            value="1,028"
            growth="+9.6%"
            icon={<Package />}
          />
        </div>

        <div className="grid gap-6 xl:grid-cols-3">
          <section className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm xl:col-span-2 sm:p-6">
            <div className="mb-7 flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="font-bold text-gray-900">Revenue Overview</h2>
                <p className="mt-1 text-sm text-gray-500">
                  Monthly marketplace revenue
                </p>
              </div>
              <div className="flex items-center gap-2 text-sm text-violet-600">
                <span className="h-2.5 w-2.5 rounded-full bg-violet-500" />
                Revenue
              </div>
            </div>

            <div className="flex h-64 items-end gap-2 border-b border-gray-100 pb-2 sm:gap-4">
              {monthlyData.map((item) => (
                <div
                  key={item.month}
                  className="flex h-full min-w-0 flex-1 flex-col items-center justify-end gap-2"
                >
                  <div
                    className="w-full max-w-9 rounded-t-lg bg-violet-500 transition hover:bg-violet-700"
                    style={{
                      height: `${(item.revenue / maxRevenue) * 85}%`,
                    }}
                    title={`$${item.revenue}`}
                  />
                  <span className="text-[10px] text-gray-400 sm:text-xs">
                    {item.month}
                  </span>
                </div>
              ))}
            </div>

            <div className="mt-5 flex items-center justify-between">
              <div>
                <p className="text-xs text-gray-400">Highest monthly revenue</p>
                <p className="mt-1 font-bold text-gray-900">$6,100</p>
              </div>
              <div className="text-right">
                <p className="text-xs text-gray-400">Total recorded sales</p>
                <p className="mt-1 font-bold text-gray-900">988 orders</p>
              </div>
            </div>
          </section>

          <section className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm sm:p-6">
            <div className="mb-6">
              <h2 className="font-bold text-gray-900">Sales Summary</h2>
              <p className="mt-1 text-sm text-gray-500">
                Marketplace overview
              </p>
            </div>

            <div className="space-y-6">
              <SummaryRow
                label="Completed Orders"
                value="842"
                percentage={85}
                color="bg-emerald-500"
              />
              <SummaryRow
                label="Pending Orders"
                value="98"
                percentage={10}
                color="bg-amber-500"
              />
              <SummaryRow
                label="Cancelled Orders"
                value="48"
                percentage={5}
                color="bg-red-500"
              />
            </div>

            <div className="mt-8 rounded-xl bg-violet-50 p-4">
              <div className="flex items-center gap-2 text-violet-700">
                <TrendingUp size={18} />
                <span className="text-sm font-semibold">Marketplace Growth</span>
              </div>
              <p className="mt-2 text-2xl font-bold text-violet-700">
                +12.8%
              </p>
              <p className="mt-1 text-xs text-violet-600">
                Demo growth metric compared with previous period.
              </p>
            </div>
          </section>
        </div>

        <section className="mt-6 overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm">
          <div className="flex items-center justify-between border-b border-gray-100 p-5">
            <div>
              <h2 className="font-bold text-gray-900">Top Performing Products</h2>
              <p className="mt-1 text-sm text-gray-500">
                Products ranked by demo sales data
              </p>
            </div>
            <CalendarDays className="text-gray-400" size={20} />
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[600px] text-left text-sm">
              <thead className="bg-gray-50 text-xs uppercase text-gray-500">
                <tr>
                  <th className="px-5 py-4">Product</th>
                  <th className="px-5 py-4">Category</th>
                  <th className="px-5 py-4">Units Sold</th>
                  <th className="px-5 py-4">Revenue</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {topProducts.map((product, index) => (
                  <tr key={product.name} className="hover:bg-gray-50">
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-3">
                        <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-violet-50 text-xs font-bold text-violet-600">
                          {index + 1}
                        </span>
                        <span className="font-semibold text-gray-800">
                          {product.name}
                        </span>
                      </div>
                    </td>
                    <td className="px-5 py-4 text-gray-500">
                      {product.category}
                    </td>
                    <td className="px-5 py-4 font-medium text-gray-700">
                      {product.sales}
                    </td>
                    <td className="px-5 py-4 font-bold text-gray-900">
                      ${product.revenue.toLocaleString()}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <p className="mt-5 text-xs text-gray-400">
          All figures on this page are sample data. Live analytics will require
          backend aggregation and real order/payment records.
        </p>
      </div>
    </main>
  );
}

function StatCard({
  title,
  value,
  growth,
  icon,
}: {
  title: string;
  value: string;
  growth: string;
  icon: React.ReactNode;
}) {
  return (
    <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
      <div className="mb-4 flex items-center justify-between">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-violet-50 text-violet-600">
          {icon}
        </div>
        <span className="flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-600">
          <TrendingUp size={13} />
          {growth}
        </span>
      </div>
      <p className="text-sm text-gray-500">{title}</p>
      <p className="mt-1 text-2xl font-bold text-gray-900">{value}</p>
    </div>
  );
}

function SummaryRow({
  label,
  value,
  percentage,
  color,
}: {
  label: string;
  value: string;
  percentage: number;
  color: string;
}) {
  return (
    <div>
      <div className="mb-2 flex items-center justify-between text-sm">
        <span className="text-gray-600">{label}</span>
        <span className="font-semibold text-gray-900">{value}</span>
      </div>
      <div className="h-2 overflow-hidden rounded-full bg-gray-100">
        <div
          className={`h-full rounded-full ${color}`}
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  );
}
