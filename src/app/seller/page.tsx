"use client";

import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import Navbar from "@/components/layout/navbar";
import Footer from "@/components/layout/footer";
import apiRequest, { type ApiResponse } from "@/lib/api";
import {
  Package,
  CheckCircle2,
  Clock,
  Star,
  Plus,
  ArrowUpRight,
  TrendingUp,
  DollarSign,
  Store,
  Users,
  RefreshCw,
} from "lucide-react";

interface SellerProfile {
  _id: string;
  userId: string;
  name: string;
  email: string;
  storeName: string;
  storeDescription: string;
  status: string;
}

interface SellerStats {
  totalProducts: number;
  approvedProducts: number;
  pendingProducts: number;
  rejectedProducts: number;
  archivedProducts: number;
  averageRating: number;
  totalReviews: number;
}

interface SellerMeResponse {
  success: boolean;
  message: string;
  data: {
    seller: SellerProfile;
    stats: SellerStats;
  };
}

interface RecentProduct {
  _id: string;
  title: string;
  price: number;
  status: "pending" | "approved" | "rejected" | "archived";
  createdAt?: string;
}

const statusBadges: Record<RecentProduct["status"], string> = {
  approved: "bg-green-50 text-green-700",
  pending: "bg-amber-50 text-amber-700",
  rejected: "bg-red-50 text-red-700",
  archived: "bg-slate-100 text-slate-600",
};

const statusLabels: Record<RecentProduct["status"], string> = {
  approved: "Approved",
  pending: "Pending",
  rejected: "Rejected",
  archived: "Archived",
};

const formatDate = (value?: string) => {
  if (!value) return "—";

  return new Date(value).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
};

export default function SellerDashboardPage() {
  const [seller, setSeller] = useState<SellerProfile | null>(null);
  const [stats, setStats] = useState<SellerStats | null>(null);
  const [recentProducts, setRecentProducts] = useState<RecentProduct[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchData = useCallback(async () => {
    try {
      setLoading(true);
      setError("");

      const [profileResponse, productsResponse] = await Promise.all([
        apiRequest<SellerMeResponse>("/api/v1/sellers/me"),
        apiRequest<ApiResponse<RecentProduct[]>>(
          "/api/v1/products/my-products"
        ),
      ]);

      setSeller(profileResponse.data.seller);
      setStats(profileResponse.data.stats);
      setRecentProducts(productsResponse.data);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Unable to load your seller dashboard."
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void fetchData();
  }, [fetchData]);

  const statCards = [
    {
      title: "Total Products",
      value: stats ? String(stats.totalProducts) : "—",
      note: "Across all statuses",
      icon: Package,
      color: "bg-violet-100 text-violet-600",
    },
    {
      title: "Approved",
      value: stats ? String(stats.approvedProducts) : "—",
      note: "Live in the marketplace",
      icon: CheckCircle2,
      color: "bg-emerald-100 text-emerald-600",
    },
    {
      title: "Pending Review",
      value: stats ? String(stats.pendingProducts) : "—",
      note: "Awaiting admin approval",
      icon: Clock,
      color: "bg-orange-100 text-orange-600",
    },
    {
      title: "Store Rating",
      value:
        stats && stats.averageRating > 0
          ? stats.averageRating.toFixed(1)
          : "—",
      note: stats
        ? `Based on ${stats.totalReviews} ${
            stats.totalReviews === 1 ? "review" : "reviews"
          }`
        : "Based on product reviews",
      icon: Star,
      color: "bg-amber-100 text-amber-600",
    },
  ];

  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-slate-50 px-4 py-10">
        <div className="mx-auto max-w-7xl">
          {/* Header */}
          <div className="mb-9 flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
            <div>
              <p className="mb-2 text-sm font-semibold uppercase tracking-wider text-violet-600">
                SELLER CENTER
              </p>
              <h1 className="text-3xl font-bold tracking-tight text-slate-900">
                Seller Dashboard
              </h1>
              <p className="mt-2 text-sm text-slate-500">
                Manage your store, products, orders and earnings.
              </p>
            </div>

            <Link
              href="/seller/products/new"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-violet-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-violet-200 transition hover:bg-violet-700"
            >
              <Plus size={18} />
              Add New Product
            </Link>
          </div>

          {/* Error */}
          {error && (
            <div className="mb-7 flex flex-col gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700 sm:flex-row sm:items-center sm:justify-between">
              <p>{error}</p>
              <button
                onClick={() => void fetchData()}
                className="inline-flex items-center gap-2 font-semibold hover:underline"
              >
                <RefreshCw size={15} />
                Try Again
              </button>
            </div>
          )}

          {/* Store Banner */}
          <section className="mb-7 overflow-hidden rounded-2xl bg-gradient-to-r from-violet-600 via-indigo-600 to-blue-600 p-6 text-white sm:p-8">
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
              <div>
                <div className="mb-3 flex items-center gap-2 text-sm text-violet-100">
                  <Store size={17} />
                  YOUR STORE
                </div>
                <h2 className="text-2xl font-bold sm:text-3xl">
                  {loading && !seller
                    ? "Loading your store..."
                    : seller?.storeName ?? "Your Store"}
                </h2>
                <p className="mt-2 max-w-xl text-sm leading-6 text-violet-100">
                  {seller?.storeDescription ??
                    "Create, share and sell premium digital products to customers around the world."}
                </p>
                <div className="mt-5 flex flex-wrap items-center gap-4 text-sm">
                  <span className="flex items-center gap-1.5">
                    <Star size={16} fill="currentColor" />
                    {stats && stats.averageRating > 0
                      ? stats.averageRating.toFixed(1)
                      : "—"}{" "}
                    Store Rating
                  </span>
                  <span className="flex items-center gap-1.5">
                    <Users size={16} />
                    {stats
                      ? `${stats.totalReviews} ${
                          stats.totalReviews === 1 ? "Review" : "Reviews"
                        }`
                      : "— Reviews"}
                  </span>
                </div>
              </div>

              <Link
                href="/seller/store"
                className="inline-flex items-center justify-center gap-2 self-start rounded-xl bg-white px-5 py-3 text-sm font-semibold text-violet-700 transition hover:bg-violet-50 md:self-center"
              >
                View Store
                <ArrowUpRight size={17} />
              </Link>
            </div>
          </section>

          {/* Stats */}
          <section className="mb-7 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {loading && !stats
              ? Array.from({ length: 4 }).map((_, index) => (
                  <div
                    key={`skeleton-${index}`}
                    className="h-40 animate-pulse rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
                  />
                ))
              : statCards.map((stat) => {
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
                      <p className="mt-2 text-xs font-medium text-slate-500">
                        {stat.note}
                      </p>
                    </div>
                  );
                })}
          </section>

          <div className="grid gap-6 lg:grid-cols-[1fr_320px]">
            {/* Recent Products */}
            <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
              <div className="flex items-center justify-between border-b border-slate-100 p-5">
                <div>
                  <h2 className="font-bold text-slate-900">
                    Recent Products
                  </h2>
                  <p className="mt-1 text-xs text-slate-500">
                    Latest products added to your store
                  </p>
                </div>
                <Link
                  href="/seller/products"
                  className="text-sm font-semibold text-violet-600 hover:text-violet-700"
                >
                  View All
                </Link>
              </div>

              {loading && !recentProducts.length ? (
                <div className="space-y-4 p-5">
                  {Array.from({ length: 3 }).map((_, index) => (
                    <div
                      key={`product-skeleton-${index}`}
                      className="h-14 animate-pulse rounded-xl bg-slate-100"
                    />
                  ))}
                </div>
              ) : recentProducts.length === 0 ? (
                <div className="p-10 text-center">
                  <Package
                    size={32}
                    className="mx-auto mb-3 text-slate-300"
                  />
                  <h3 className="font-semibold text-slate-800">
                    No products yet
                  </h3>
                  <p className="mt-1 text-sm text-slate-500">
                    Start selling by adding your first digital product.
                  </p>
                  <Link
                    href="/seller/products/new"
                    className="mt-4 inline-flex items-center gap-2 rounded-xl bg-violet-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-violet-700"
                  >
                    <Plus size={16} />
                    Add Product
                  </Link>
                </div>
              ) : (
                <div className="divide-y divide-slate-100">
                  {recentProducts.slice(0, 4).map((product) => (
                    <div
                      key={product._id}
                      className="flex flex-col gap-3 p-5 sm:flex-row sm:items-center sm:justify-between"
                    >
                      <div className="flex items-center gap-3">
                        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-violet-50 text-violet-600">
                          <Package size={20} />
                        </div>
                        <div>
                          <p className="text-sm font-semibold text-slate-900">
                            {product.title}
                          </p>
                          <p className="mt-1 text-xs text-slate-500">
                            {formatDate(product.createdAt)}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center justify-between gap-4 sm:justify-end">
                        <span className="text-sm font-bold text-slate-900">
                          ${product.price.toFixed(2)}
                        </span>
                        <span
                          className={`rounded-full px-3 py-1 text-xs font-semibold ${statusBadges[product.status]}`}
                        >
                          {statusLabels[product.status]}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </section>

            {/* Quick Actions */}
            <aside className="space-y-5">
              <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                <h2 className="mb-4 font-bold text-slate-900">
                  Quick Actions
                </h2>

                <div className="space-y-2">
                  <Link
                    href="/seller/products/new"
                    className="flex items-center gap-3 rounded-xl p-3 text-sm font-medium text-slate-600 transition hover:bg-violet-50 hover:text-violet-700"
                  >
                    <Plus size={18} />
                    Add New Product
                  </Link>

                  <Link
                    href="/seller/products"
                    className="flex items-center gap-3 rounded-xl p-3 text-sm font-medium text-slate-600 transition hover:bg-violet-50 hover:text-violet-700"
                  >
                    <Package size={18} />
                    Manage Products
                  </Link>

                  <Link
                    href="/seller/earnings"
                    className="flex items-center gap-3 rounded-xl p-3 text-sm font-medium text-slate-600 transition hover:bg-violet-50 hover:text-violet-700"
                  >
                    <DollarSign size={18} />
                    View Earnings
                  </Link>

                  <Link
                    href="/seller/analytics"
                    className="flex items-center gap-3 rounded-xl p-3 text-sm font-medium text-slate-600 transition hover:bg-violet-50 hover:text-violet-700"
                  >
                    <TrendingUp size={18} />
                    Sales Analytics
                  </Link>
                </div>
              </section>

              <section className="rounded-2xl border border-violet-100 bg-violet-50 p-5">
                <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-white text-violet-600">
                  <Clock size={20} />
                </div>
                <h3 className="font-bold text-slate-900">
                  Keep Growing!
                </h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">
                  Upload quality products and keep your store updated to
                  attract more customers.
                </p>
                <Link
                  href="/seller/products/new"
                  className="mt-4 inline-flex items-center gap-1 text-sm font-bold text-violet-700"
                >
                  Add a Product <ArrowUpRight size={15} />
                </Link>
              </section>
            </aside>
          </div>
        </div>
      </main>

      <Footer />
    </>
  );
}
