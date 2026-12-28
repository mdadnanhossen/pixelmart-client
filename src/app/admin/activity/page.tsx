
"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  Activity as ActivityIcon,
  AlertCircle,
  ArrowLeft,
  Clock,
  Filter,
  Loader2,
  Package,
  RefreshCw,
  Search,
  Store,
  Tags,
  UserPlus,
  type LucideIcon,
} from "lucide-react";

import { getApiErrorMessage } from "@/lib/api";
import {
  adminService,
  type AdminActivity as ActivityRecord,
  type AdminActivityType,
} from "@/services/admin.service";

const iconMap: Record<AdminActivityType, LucideIcon> = {
  product: Package,
  seller: Store,
  user: UserPlus,
  category: Tags,
};

const colorMap: Record<AdminActivityType, string> = {
  product: "bg-violet-50 text-violet-600",
  seller: "bg-amber-50 text-amber-600",
  user: "bg-blue-50 text-blue-600",
  category: "bg-emerald-50 text-emerald-600",
};

const typeLabels: Record<AdminActivityType, string> = {
  product: "Product",
  seller: "Seller",
  user: "User",
  category: "Category",
};

const filterOptions: { value: string; label: string }[] = [
  { value: "All", label: "All Activities" },
  { value: "product", label: "Product" },
  { value: "seller", label: "Seller" },
  { value: "user", label: "User" },
  { value: "category", label: "Category" },
];

const formatDateTime = (timestamp: string) => {
  const date = new Date(timestamp);

  if (Number.isNaN(date.getTime())) {
    return { date: "—", time: "" };
  }

  return {
    date: date.toLocaleDateString(undefined, {
      year: "numeric",
      month: "short",
      day: "numeric",
    }),
    time: date.toLocaleTimeString(undefined, {
      hour: "numeric",
      minute: "2-digit",
    }),
  };
};

function ActivitySkeleton() {
  return (
    <div className="space-y-6" aria-hidden="true">
      {Array.from({ length: 5 }).map((_, index) => (
        <div key={index} className="flex gap-4">
          <div className="h-10 w-10 shrink-0 animate-pulse rounded-xl bg-gray-100" />
          <div className="flex-1">
            <div className="h-3 w-1/3 animate-pulse rounded bg-gray-100" />
            <div className="mt-2 h-3 w-2/3 animate-pulse rounded bg-gray-100" />
            <div className="mt-3 h-3 w-24 animate-pulse rounded bg-gray-100" />
          </div>
        </div>
      ))}
    </div>
  );
}

export default function AdminActivityPage() {
  const [activities, setActivities] = useState<ActivityRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");

  // Event handlers (retry / refresh) call this.
  const fetchActivities = useCallback(async () => {
    setLoading(true);
    setError("");

    try {
      const response = await adminService.getDashboardStats();
      setActivities(response.data.activities);
    } catch (err) {
      setError(getApiErrorMessage(err, "Failed to load activities."));
    } finally {
      setLoading(false);
    }
  }, []);

  // Initial load with an `active` flag so an unmount mid-request cannot
  // set state on a dead component.
  useEffect(() => {
    let active = true;

    const run = async () => {
      setLoading(true);
      setError("");

      try {
        const response = await adminService.getDashboardStats();

        if (active) setActivities(response.data.activities);
      } catch (err) {
        if (active) {
          setError(getApiErrorMessage(err, "Failed to load activities."));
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

  const filteredActivities = useMemo(() => {
    return activities.filter((item) => {
      const query = search.trim().toLowerCase();

      const matchesSearch =
        !query ||
        item.title.toLowerCase().includes(query) ||
        item.description.toLowerCase().includes(query);

      const matchesFilter = filter === "All" || item.type === filter;

      return matchesSearch && matchesFilter;
    });
  }, [activities, search, filter]);

  return (
    <main className="min-h-screen bg-gray-50 px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-5xl">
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
              <ActivityIcon size={24} />
            </div>
            <h1 className="text-3xl font-bold text-gray-900">
              Activity Logs
            </h1>
            <p className="mt-2 text-gray-500">
              Review recent activities across your marketplace.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => void fetchActivities()}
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

            <div className="rounded-xl border border-gray-200 bg-white px-4 py-3">
              <p className="text-xs text-gray-400">Displayed activities</p>
              <p className="text-2xl font-bold text-gray-900">
                {filteredActivities.length}
              </p>
            </div>
          </div>
        </div>

        <section className="mb-6 rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div className="relative">
              <Search
                size={17}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
              />
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search activities..."
                className="w-full rounded-xl border border-gray-200 py-3 pl-10 pr-4 text-sm outline-none focus:border-violet-500 md:w-72"
              />
            </div>

            <div className="flex items-center gap-2">
              <Filter size={17} className="text-gray-400" />
              <select
                value={filter}
                onChange={(e) => setFilter(e.target.value)}
                className="rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-violet-500"
              >
                {filterOptions.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </section>

        <section className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm sm:p-7">
          <div className="mb-6 flex items-center justify-between">
            <div>
              <h2 className="text-lg font-bold text-gray-900">
                Recent Activity
              </h2>
              <p className="mt-1 text-sm text-gray-500">
                Marketplace event history
              </p>
            </div>
            <Clock size={20} className="text-gray-400" />
          </div>

          {loading && activities.length === 0 ? (
            <ActivitySkeleton />
          ) : error && activities.length === 0 ? (
            <div className="py-12 text-center">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-red-50 text-red-500">
                <AlertCircle size={24} />
              </div>
              <p className="mt-4 font-semibold text-gray-700">
                Could not load activities
              </p>
              <p className="mt-1 text-sm text-gray-500">{error}</p>

              <button
                type="button"
                onClick={() => void fetchActivities()}
                disabled={loading}
                className="mt-5 inline-flex items-center gap-2 rounded-xl bg-violet-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-violet-700 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {loading ? (
                  <Loader2 size={15} className="animate-spin" />
                ) : (
                  <RefreshCw size={15} />
                )}
                Retry
              </button>
            </div>
          ) : filteredActivities.length > 0 ? (
            <div className="space-y-6">
              {filteredActivities.map((item, index) => {
                const Icon = iconMap[item.type] ?? Package;
                const { date, time } = formatDateTime(item.timestamp);

                return (
                  <div key={item.id} className="relative flex gap-4">
                    {index !== filteredActivities.length - 1 && (
                      <div className="absolute left-5 top-12 h-full w-px bg-gray-100" />
                    )}

                    <div
                      className={`relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${
                        colorMap[item.type] ?? colorMap.product
                      }`}
                    >
                      <Icon size={19} />
                    </div>

                    <div className="min-w-0 flex-1 border-b border-gray-100 pb-6 last:border-0">
                      <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
                        <div>
                          <h3 className="font-semibold text-gray-900">
                            {item.title}
                          </h3>
                          <p className="mt-1 text-sm text-gray-500">
                            {item.description}
                          </p>
                        </div>

                        <div className="shrink-0 text-left sm:text-right">
                          <p className="text-xs font-medium text-gray-600">
                            {date}
                          </p>
                          <p className="mt-1 text-xs text-gray-400">{time}</p>
                        </div>
                      </div>

                      <span className="mt-3 inline-block rounded-full bg-gray-100 px-3 py-1 text-xs font-medium text-gray-600">
                        {typeLabels[item.type] ?? "Activity"}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="py-12 text-center">
              <ActivityIcon
                className="mx-auto mb-3 text-gray-300"
                size={36}
              />
              <p className="font-semibold text-gray-700">
                No activities found
              </p>
              <p className="mt-1 text-sm text-gray-400">
                {activities.length === 0
                  ? "New marketplace events will appear here."
                  : "Try another search or filter."}
              </p>
            </div>
          )}
        </section>

        {!loading && !error && activities.length > 0 && (
          <p className="mt-5 text-xs text-gray-400">
            Showing the latest {activities.length} recorded marketplace
            events, generated from live database records.
          </p>
        )}
      </div>
    </main>
  );
}
