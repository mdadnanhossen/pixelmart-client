"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import {
  Activity,
  AlertCircle,
  ArrowUpRight,
  BarChart3,
  CheckCircle2,
  Clock,
  DollarSign,
  Loader2,
  Package,
  RefreshCw,
  ShieldCheck,
  ShoppingBag,
  Store,
  Tags,
  UserPlus,
  Users,
  type LucideIcon,
} from "lucide-react";

import { getApiErrorMessage } from "@/lib/api";
import {
  adminService,
  type AdminActivityType,
  type AdminDashboardStats,
  type AdminPendingActionKey,
} from "@/services/admin.service";

// ---------------------------------------------------------------------------
// Presentation maps (all data comes from the API — nothing here is a value
// that gets displayed as a statistic).
// ---------------------------------------------------------------------------

const PENDING_ACTION_META: Record<
  AdminPendingActionKey,
  { href: string; icon: LucideIcon }
> = {
  products: { href: "/admin/products?status=pending", icon: Package },
  sellers: { href: "/admin/sellers", icon: Store },
};

const ACTIVITY_META: Record<
  AdminActivityType,
  { icon: LucideIcon; color: string }
> = {
  product: { icon: Package, color: "bg-blue-100 text-blue-600" },
  seller: { icon: Store, color: "bg-violet-100 text-violet-600" },
  user: { icon: UserPlus, color: "bg-emerald-100 text-emerald-600" },
  category: { icon: Tags, color: "bg-amber-100 text-amber-600" },
};

interface QuickLink {
  title: string;
  description: string;
  href: string;
  icon: LucideIcon;
}

const quickLinks: QuickLink[] = [
  {
    title: "Manage Users",
    description: "View and manage user accounts",
    href: "/admin/users",
    icon: Users,
  },
  {
    title: "Manage Sellers",
    description: "Review seller applications",
    href: "/admin/sellers",
    icon: Store,
  },
  {
    title: "Manage Products",
    description: "Review and moderate products",
    href: "/admin/products",
    icon: Package,
  },
  {
    title: "Manage Categories",
    description: "Organize the marketplace taxonomy",
    href: "/admin/categories",
    icon: Tags,
  },
];

/**
 * Orders and analytics have no backend module yet, so they render as
 * explicit unavailable states instead of linking to demo screens.
 */
const unavailableLinks: { title: string; description: string; icon: LucideIcon }[] =
  [
    {
      title: "Manage Orders",
      description:
        "Unavailable — the orders module has not been implemented yet, so no order records exist.",
      icon: ShoppingBag,
    },
    {
      title: "Analytics",
      description:
        "Unavailable — no analytics or reporting data source exists yet.",
      icon: BarChart3,
    },
  ];

function formatRelativeTime(timestamp: string): string {
  const then = new Date(timestamp).getTime();

  if (Number.isNaN(then)) return "Recently";

  const diff = Date.now() - then;

  if (diff < 60_000) return "Just now";

  const minutes = Math.floor(diff / 60_000);
  if (minutes < 60) {
    return `${minutes} minute${minutes === 1 ? "" : "s"} ago`;
  }

  const hours = Math.floor(minutes / 60);
  if (hours < 24) {
    return `${hours} hour${hours === 1 ? "" : "s"} ago`;
  }

  const days = Math.floor(hours / 24);
  if (days < 30) {
    return `${days} day${days === 1 ? "" : "s"} ago`;
  }

  return new Date(timestamp).toLocaleDateString(undefined, {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

function SkeletonBlock({ className }: { className: string }) {
  return <div className={`animate-pulse rounded-lg bg-gray-100 ${className}`} />;
}

function DashboardSkeleton() {
  return (
    <div aria-hidden="true">
      <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
        {Array.from({ length: 6 }).map((_, index) => (
          <div
            key={index}
            className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm"
          >
            <div className="mb-5 flex items-center justify-between">
              <SkeletonBlock className="h-11 w-11 rounded-xl" />
              <SkeletonBlock className="h-4 w-20" />
            </div>
            <SkeletonBlock className="h-3 w-24" />
            <SkeletonBlock className="mt-3 h-7 w-20" />
            <SkeletonBlock className="mt-3 h-3 w-32" />
          </div>
        ))}
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-3">
        <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm lg:col-span-1">
          <SkeletonBlock className="h-5 w-32" />
          <div className="mt-6 space-y-4">
            {Array.from({ length: 2 }).map((_, index) => (
              <SkeletonBlock key={index} className="h-16 w-full rounded-xl" />
            ))}
          </div>
        </div>

        <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm lg:col-span-2">
          <SkeletonBlock className="h-5 w-36" />
          <div className="mt-6 space-y-5">
            {Array.from({ length: 4 }).map((_, index) => (
              <div key={index} className="flex gap-4">
                <SkeletonBlock className="h-10 w-10 shrink-0 rounded-xl" />
                <div className="flex-1">
                  <SkeletonBlock className="h-3 w-1/3" />
                  <SkeletonBlock className="mt-2 h-3 w-2/3" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function AdminDashboardPage() {
  const [stats, setStats] = useState<AdminDashboardStats | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Fetches and applies state. Only event handlers (refresh / retry) call
  // this — the effect below applies state itself.
  const fetchStats = useCallback(async () => {
    setLoading(true);
    setError("");

    try {
      const response = await adminService.getDashboardStats();
      setStats(response.data);
    } catch (err) {
      setError(getApiErrorMessage(err, "Failed to load dashboard statistics."));
    } finally {
      setLoading(false);
    }
  }, []);

  // Initial load. The loader is defined inside the effect with an `active`
  // flag so unmounting mid-request cannot set state on a dead component.
  useEffect(() => {
    let active = true;

    const run = async () => {
      setLoading(true);
      setError("");

      try {
        const response = await adminService.getDashboardStats();

        if (active) setStats(response.data);
      } catch (err) {
        if (active) {
          setError(
            getApiErrorMessage(err, "Failed to load dashboard statistics.")
          );
        }
      } finally {
        if (active) setLoading(false);
      }
    };

    void run();

    return () => {
      active = false;
    };
  }, []);

  const showSkeleton = loading && !stats;
  const showError = Boolean(error) && !stats;

  const totals = stats?.totals;
  const thisMonth = stats?.thisMonth;

  const pendingTotal = (stats?.pendingActions ?? []).reduce(
    (sum, action) => sum + action.count,
    0
  );
  const activePendingActions = (stats?.pendingActions ?? []).filter(
    (action) => action.count > 0
  );
  const recentActivities = (stats?.activities ?? []).slice(0, 6);

  const statCards: {
    title: string;
    value: number;
    icon: LucideIcon;
    color: string;
    note: string;
    notePositive: boolean;
    noteWarning?: boolean;
  }[] = totals && thisMonth
    ? [
        {
          title: "Total Users",
          value: totals.users,
          icon: Users,
          color: "bg-blue-100 text-blue-600",
          note: `${thisMonth.users} new this month`,
          notePositive: thisMonth.users > 0,
        },
        {
          title: "Total Sellers",
          value: totals.sellers,
          icon: Store,
          color: "bg-violet-100 text-violet-600",
          note: `${thisMonth.sellers} new this month`,
          notePositive: thisMonth.sellers > 0,
        },
        {
          title: "Total Products",
          value: totals.products,
          icon: Package,
          color: "bg-amber-100 text-amber-600",
          note: `${thisMonth.products} new this month`,
          notePositive: thisMonth.products > 0,
        },
        {
          title: "Pending Products",
          value: totals.pendingProducts,
          icon: Clock,
          color: "bg-orange-100 text-orange-600",
          note: "Awaiting moderation",
          notePositive: false,
          noteWarning: true,
        },
        {
          title: "Approved Products",
          value: totals.approvedProducts,
          icon: CheckCircle2,
          color: "bg-emerald-100 text-emerald-600",
          note: "Live on the marketplace",
          notePositive: false,
        },
      ]
    : [];

  return (
    <main className="min-h-screen bg-slate-50">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <div className="mb-2 flex items-center gap-2 text-sm font-medium text-violet-600">
              <ShieldCheck size={17} />
              Administration Panel
            </div>

            <h1 className="text-3xl font-bold tracking-tight text-gray-900">
              Admin Dashboard
            </h1>

            <p className="mt-2 text-sm text-gray-500">
              Monitor and manage your PixelMart marketplace.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => void fetchStats()}
              disabled={loading}
              className="inline-flex items-center gap-2 rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm font-semibold text-gray-600 shadow-sm transition hover:border-violet-200 hover:text-violet-700 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading ? (
                <Loader2 size={16} className="animate-spin" />
              ) : (
                <RefreshCw size={16} />
              )}
              Refresh
            </button>

            <div className="flex items-center gap-3 rounded-xl border border-gray-200 bg-white px-4 py-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-violet-100 text-violet-700">
                <ShieldCheck size={20} />
              </div>

              <div>
                <p className="text-sm font-semibold text-gray-900">
                  Administrator
                </p>
                <p className="text-xs text-gray-500">Platform Management</p>
              </div>
            </div>
          </div>
        </div>

        {/* Refresh error while stale data is still visible */}
        {error && stats && (
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3">
            <p className="flex items-center gap-2 text-sm font-medium text-amber-800">
              <AlertCircle size={16} className="shrink-0" />
              {error} Showing the last loaded numbers.
            </p>

            <button
              type="button"
              onClick={() => void fetchStats()}
              disabled={loading}
              className="text-sm font-bold text-amber-800 underline-offset-2 hover:underline disabled:opacity-60"
            >
              Try again
            </button>
          </div>
        )}

        {showSkeleton ? (
          <DashboardSkeleton />
        ) : showError ? (
          /* Load failed before any data arrived */
          <div className="rounded-2xl border border-gray-100 bg-white p-10 text-center shadow-sm">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-red-50 text-red-500">
              <AlertCircle size={24} />
            </div>

            <h2 className="mt-4 text-lg font-bold text-gray-900">
              Could not load the dashboard
            </h2>

            <p className="mx-auto mt-2 max-w-md text-sm text-gray-500">
              {error}
            </p>

            <button
              type="button"
              onClick={() => void fetchStats()}
              disabled={loading}
              className="mt-6 inline-flex items-center gap-2 rounded-xl bg-violet-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-violet-700 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading ? (
                <Loader2 size={16} className="animate-spin" />
              ) : (
                <RefreshCw size={16} />
              )}
              Retry
            </button>
          </div>
        ) : (
          <>
            {/* Stats */}
            <div className="mb-8 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
              {statCards.map((stat) => {
                const Icon = stat.icon;

                return (
                  <div
                    key={stat.title}
                    className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
                  >
                    <div className="mb-5 flex items-center justify-between">
                      <div
                        className={`flex h-11 w-11 items-center justify-center rounded-xl ${stat.color}`}
                      >
                        <Icon size={21} />
                      </div>

                      {stat.noteWarning && (
                        <span className="rounded-lg bg-amber-50 px-2.5 py-1 text-xs font-bold text-amber-700">
                          Needs review
                        </span>
                      )}
                    </div>

                    <p className="text-sm text-gray-500">{stat.title}</p>

                    <h2 className="mt-1 text-2xl font-bold text-gray-900">
                      {stat.value.toLocaleString()}
                    </h2>

                    <p
                      className={`mt-2 text-xs ${
                        stat.noteWarning
                          ? "font-semibold text-amber-600"
                          : stat.notePositive
                            ? "font-semibold text-emerald-600"
                            : "text-gray-400"
                      }`}
                    >
                      {stat.note}
                    </p>
                  </div>
                );
              })}

              {/* Revenue: only shown as real data when payments exist */}
              <div className="rounded-2xl border border-dashed border-gray-200 bg-white p-5 shadow-sm">
                <div className="mb-5 flex items-center justify-between">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gray-100 text-gray-400">
                    <DollarSign size={21} />
                  </div>

                  <span className="rounded-lg bg-gray-100 px-2.5 py-1 text-xs font-bold text-gray-500">
                    Unavailable
                  </span>
                </div>

                <p className="text-sm text-gray-500">Total Revenue</p>

                <h2 className="mt-1 text-2xl font-bold text-gray-400">
                  {stats?.revenue.available && stats.revenue.total !== null
                    ? `$${stats.revenue.total.toLocaleString()}`
                    : "—"}
                </h2>

                <p className="mt-2 text-xs leading-5 text-gray-400">
                  {stats?.revenue.reason}
                </p>
              </div>
            </div>

            {/* Main Grid */}
            <div className="mb-8 grid gap-6 lg:grid-cols-3">
              {/* Pending Tasks */}
              <section className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm lg:col-span-1">
                <div className="mb-6 flex items-center justify-between">
                  <div>
                    <h2 className="text-lg font-bold text-gray-900">
                      Pending Actions
                    </h2>
                    <p className="mt-1 text-xs text-gray-500">
                      Items requiring your attention
                    </p>
                  </div>

                  <span
                    className={`rounded-lg px-3 py-1 text-xs font-bold ${
                      pendingTotal > 0
                        ? "bg-amber-50 text-amber-700"
                        : "bg-emerald-50 text-emerald-700"
                    }`}
                  >
                    {pendingTotal} {pendingTotal === 1 ? "Task" : "Tasks"}
                  </span>
                </div>

                {pendingTotal > 0 ? (
                  <div className="space-y-4">
                    {activePendingActions.map((action) => {
                      const meta = PENDING_ACTION_META[action.key];
                      const Icon = meta?.icon ?? Package;

                      return (
                        <Link
                          key={action.key}
                          href={meta?.href ?? "/admin"}
                          className="flex items-center gap-3 rounded-xl border border-gray-100 p-4 transition hover:border-violet-200 hover:bg-violet-50/40"
                        >
                          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-violet-100 text-violet-600">
                            <Icon size={19} />
                          </div>

                          <div className="min-w-0 flex-1">
                            <h3 className="text-sm font-semibold text-gray-900">
                              {action.title}
                            </h3>
                            <p className="mt-1 text-xs text-gray-500">
                              {action.description}
                            </p>
                          </div>

                          <span className="rounded-lg bg-amber-100 px-2.5 py-1 text-xs font-bold text-amber-700">
                            {action.count}
                          </span>
                        </Link>
                      );
                    })}
                  </div>
                ) : (
                  <div className="rounded-xl border border-emerald-100 bg-emerald-50/50 p-6 text-center">
                    <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
                      <CheckCircle2 size={21} />
                    </div>

                    <p className="mt-3 text-sm font-semibold text-emerald-800">
                      All caught up
                    </p>
                    <p className="mt-1 text-xs text-emerald-700/80">
                      No products or seller applications need review.
                    </p>
                  </div>
                )}
              </section>

              {/* Recent Activities */}
              <section className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm lg:col-span-2">
                <div className="mb-6 flex items-center justify-between">
                  <div>
                    <h2 className="text-lg font-bold text-gray-900">
                      Recent Activities
                    </h2>
                    <p className="mt-1 text-xs text-gray-500">
                      Latest marketplace updates
                    </p>
                  </div>

                  <div className="flex items-center gap-4">
                    {(stats?.activities.length ?? 0) > 6 && (
                      <Link
                        href="/admin/activity"
                        className="flex items-center gap-1 text-xs font-semibold text-violet-600 transition hover:text-violet-700"
                      >
                        View all
                        <ArrowUpRight size={14} />
                      </Link>
                    )}

                    <Clock size={19} className="text-gray-400" />
                  </div>
                </div>

                {recentActivities.length > 0 ? (
                  <div className="space-y-5">
                    {recentActivities.map((activity) => {
                      const meta =
                        ACTIVITY_META[
                          activity.type as AdminActivityType
                        ] ?? ACTIVITY_META.product;
                      const Icon = meta.icon;

                      return (
                        <div key={activity.id} className="flex gap-4">
                          <div
                            className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${meta.color}`}
                          >
                            <Icon size={19} />
                          </div>

                          <div className="min-w-0 flex-1 border-b border-gray-50 pb-4 last:border-0">
                            <h3 className="text-sm font-semibold text-gray-900">
                              {activity.title}
                            </h3>

                            <p className="mt-1 text-sm text-gray-500">
                              {activity.description}
                            </p>

                            <p className="mt-2 text-xs text-gray-400">
                              {formatRelativeTime(activity.timestamp)}
                            </p>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                ) : (
                  <div className="rounded-xl border border-gray-100 bg-slate-50 p-8 text-center">
                    <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-full bg-gray-100 text-gray-400">
                      <Activity size={21} />
                    </div>

                    <p className="mt-3 text-sm font-semibold text-gray-700">
                      No recent activity
                    </p>
                    <p className="mt-1 text-xs text-gray-500">
                      New products, sellers and users will show up here.
                    </p>
                  </div>
                )}
              </section>
            </div>

            {/* Quick Access */}
            <section className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
              <div className="mb-6">
                <h2 className="text-xl font-bold text-gray-900">
                  Quick Access
                </h2>
                <p className="mt-1 text-sm text-gray-500">
                  Frequently used administration tools.
                </p>
              </div>

              <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                {quickLinks.map((item) => {
                  const Icon = item.icon;

                  return (
                    <Link
                      key={item.title}
                      href={item.href}
                      className="group rounded-xl border border-gray-100 p-5 transition hover:border-violet-200 hover:bg-violet-50/40"
                    >
                      <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-violet-100 text-violet-600 transition group-hover:bg-violet-600 group-hover:text-white">
                        <Icon size={21} />
                      </div>

                      <div className="flex items-center justify-between">
                        <h3 className="font-semibold text-gray-900">
                          {item.title}
                        </h3>

                        <ArrowUpRight
                          size={17}
                          className="text-gray-400 transition group-hover:text-violet-600"
                        />
                      </div>

                      <p className="mt-2 text-xs leading-5 text-gray-500">
                        {item.description}
                      </p>
                    </Link>
                  );
                })}

                {unavailableLinks.map((item) => {
                  const Icon = item.icon;

                  return (
                    <div
                      key={item.title}
                      className="rounded-xl border border-dashed border-gray-200 bg-gray-50/70 p-5"
                    >
                      <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-gray-100 text-gray-400">
                        <Icon size={21} />
                      </div>

                      <div className="flex items-center justify-between gap-2">
                        <h3 className="font-semibold text-gray-500">
                          {item.title}
                        </h3>

                        <span className="shrink-0 rounded-full bg-white px-2.5 py-1 text-[11px] font-bold text-gray-400 ring-1 ring-gray-200">
                          Unavailable
                        </span>
                      </div>

                      <p className="mt-2 text-xs leading-5 text-gray-400">
                        {item.description}
                      </p>
                    </div>
                  );
                })}
              </div>
            </section>
          </>
        )}
      </div>
    </main>
  );
}
