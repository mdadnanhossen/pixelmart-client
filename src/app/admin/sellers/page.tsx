
"use client";

import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import {
  ArrowLeft,
  Search,
  Users,
  CheckCircle2,
  Clock,
  XCircle,
  ShieldCheck,
  Eye,
  X,
  Mail,
  MapPin,
  Store,
  Loader2,
  RefreshCw,
} from "lucide-react";

import apiRequest, { type ApiResponse } from "@/lib/api";

type SellerStatus = "pending" | "approved" | "rejected";

interface Seller {
  _id: string;
  userId: string;
  name: string;
  email: string;
  storeName: string;
  storeDescription: string;
  profileImage?: string;
  phone?: string;
  website?: string;
  address?: string;
  socialLinks?: {
    facebook?: string;
    instagram?: string;
    linkedin?: string;
  };
  status: SellerStatus;
  rejectionReason?: string;
  createdAt: string;
  updatedAt: string;
}

export default function AdminSellersPage() {
  const [sellers, setSellers] = useState<Seller[]>([]);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [selectedSeller, setSelectedSeller] = useState<Seller | null>(null);

  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState(false);
  const [error, setError] = useState("");
  const [rejectionReason, setRejectionReason] = useState("");

  const fetchSellers = useCallback(async () => {
    try {
      setLoading(true);
      setError("");

      const response = await apiRequest<ApiResponse<Seller[]>>(
        "/api/v1/sellers"
      );

      setSellers(response.data);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Failed to load seller applications."
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void fetchSellers();
  }, [fetchSellers]);

  const updateStatus = async (status: "approved" | "rejected") => {
    if (!selectedSeller) return;

    if (status === "rejected" && !rejectionReason.trim()) {
      setError("Please provide a rejection reason.");
      return;
    }

    try {
      setActionLoading(true);
      setError("");

      const response = await apiRequest<ApiResponse<Seller>>(
        `/api/v1/sellers/${selectedSeller._id}/status`,
        {
          method: "PATCH",
          body: JSON.stringify({
            status,
            ...(status === "rejected"
              ? { rejectionReason: rejectionReason.trim() }
              : {}),
          }),
        }
      );

      setSellers((previous) =>
        previous.map((seller) =>
          seller._id === selectedSeller._id
            ? response.data
            : seller
        )
      );

      setSelectedSeller(null);
      setRejectionReason("");
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Failed to update seller status."
      );
    } finally {
      setActionLoading(false);
    }
  };

  const filteredSellers = sellers.filter((seller) => {
    const keyword = search.toLowerCase();

    const matchesSearch =
      seller.name.toLowerCase().includes(keyword) ||
      seller.email.toLowerCase().includes(keyword) ||
      seller.storeName.toLowerCase().includes(keyword);

    const matchesStatus =
      statusFilter === "all" || seller.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  const approved = sellers.filter(
    (seller) => seller.status === "approved"
  ).length;

  const pending = sellers.filter(
    (seller) => seller.status === "pending"
  ).length;

  const rejected = sellers.filter(
    (seller) => seller.status === "rejected"
  ).length;

  const getStatusStyle = (status: SellerStatus) => {
    switch (status) {
      case "approved":
        return "bg-emerald-50 text-emerald-700";
      case "pending":
        return "bg-amber-50 text-amber-700";
      case "rejected":
        return "bg-red-50 text-red-700";
    }
  };

  const formatDate = (date: string) => {
    if (!date) return "—";

    return new Date(date).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  };

  return (
    <main className="min-h-screen bg-slate-50">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <Link
          href="/admin"
          className="mb-6 inline-flex items-center gap-2 text-sm font-medium text-gray-500 transition hover:text-violet-600"
        >
          <ArrowLeft size={16} />
          Back to Dashboard
        </Link>

        {/* Header */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div>
            <div className="mb-2 flex items-center gap-2 text-sm font-medium text-violet-600">
              <ShieldCheck size={17} />
              Administration
            </div>

            <h1 className="text-3xl font-bold tracking-tight text-gray-900">
              Seller Management
            </h1>

            <p className="mt-2 text-sm text-gray-500">
              Review seller applications and manage marketplace stores.
            </p>
          </div>

          <button
            onClick={() => void fetchSellers()}
            disabled={loading}
            className="inline-flex items-center gap-2 rounded-xl border border-gray-200 bg-white px-4 py-2.5 text-sm font-semibold text-gray-600 transition hover:bg-gray-50 disabled:opacity-50"
          >
            <RefreshCw size={16} />
            Refresh
          </button>
        </div>

        {/* Statistics */}
        <div className="mb-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {[
            {
              title: "Total Applications",
              value: sellers.length,
              icon: Users,
              color: "bg-violet-100 text-violet-600",
            },
            {
              title: "Approved",
              value: approved,
              icon: CheckCircle2,
              color: "bg-emerald-100 text-emerald-600",
            },
            {
              title: "Pending Review",
              value: pending,
              icon: Clock,
              color: "bg-amber-100 text-amber-600",
            },
            {
              title: "Rejected",
              value: rejected,
              icon: XCircle,
              color: "bg-red-100 text-red-600",
            },
          ].map((stat) => {
            const Icon = stat.icon;

            return (
              <div
                key={stat.title}
                className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm"
              >
                <div
                  className={`mb-4 flex h-11 w-11 items-center justify-center rounded-xl ${stat.color}`}
                >
                  <Icon size={21} />
                </div>

                <p className="text-sm text-gray-500">{stat.title}</p>

                <h2 className="mt-1 text-2xl font-bold text-gray-900">
                  {stat.value}
                </h2>
              </div>
            );
          })}
        </div>

        {/* Seller Table */}
        <section className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm sm:p-7">
          <div className="mb-6">
            <h2 className="text-xl font-bold text-gray-900">
              All Seller Applications
            </h2>

            <p className="mt-1 text-sm text-gray-500">
              Review applications and update seller status.
            </p>
          </div>

          {/* Error */}
          {error && (
            <div className="mb-5 flex items-center justify-between gap-3 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
              <p>{error}</p>
              <button
                onClick={() => setError("")}
                aria-label="Dismiss error"
              >
                <X size={17} />
              </button>
            </div>
          )}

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
                placeholder="Search seller or store..."
                className="w-full rounded-xl border border-gray-200 py-3 pl-10 pr-4 text-sm outline-none focus:border-violet-500 focus:ring-2 focus:ring-violet-100"
              />
            </div>

            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm outline-none focus:border-violet-500 sm:w-48"
            >
              <option value="all">All Applications</option>
              <option value="pending">Pending</option>
              <option value="approved">Approved</option>
              <option value="rejected">Rejected</option>
            </select>
          </div>

          {/* Table */}
          <div className="overflow-x-auto">
            <table className="w-full min-w-[850px] text-left">
              <thead>
                <tr className="border-b border-gray-100 text-xs uppercase tracking-wider text-gray-400">
                  <th className="px-4 py-4 font-semibold">Seller</th>
                  <th className="px-4 py-4 font-semibold">Store</th>
                  <th className="px-4 py-4 font-semibold">Applied</th>
                  <th className="px-4 py-4 font-semibold">Status</th>
                  <th className="px-4 py-4 text-right font-semibold">
                    Action
                  </th>
                </tr>
              </thead>

              <tbody>
                {loading ? (
                  <tr>
                    <td colSpan={5} className="py-16 text-center">
                      <Loader2 className="mx-auto animate-spin text-violet-600" />
                      <p className="mt-3 text-sm text-gray-500">
                        Loading seller applications...
                      </p>
                    </td>
                  </tr>
                ) : filteredSellers.length > 0 ? (
                  filteredSellers.map((seller) => (
                    <tr
                      key={seller._id}
                      className="border-b border-gray-50 transition hover:bg-slate-50"
                    >
                      <td className="px-4 py-5">
                        <p className="font-semibold text-gray-900">
                          {seller.name}
                        </p>
                        <p className="mt-1 text-xs text-gray-400">
                          {seller.email}
                        </p>
                      </td>

                      <td className="px-4 py-5">
                        <p className="font-semibold text-gray-800">
                          {seller.storeName}
                        </p>
                        <p className="mt-1 flex items-center gap-1 text-xs text-gray-400">
                          <MapPin size={12} />
                          {seller.address || "Location not provided"}
                        </p>
                      </td>

                      <td className="px-4 py-5 text-sm text-gray-500">
                        {formatDate(seller.createdAt)}
                      </td>

                      <td className="px-4 py-5">
                        <span
                          className={`rounded-full px-3 py-1 text-xs font-semibold ${getStatusStyle(seller.status)}`}
                        >
                          {seller.status.charAt(0).toUpperCase() +
                            seller.status.slice(1)}
                        </span>
                      </td>

                      <td className="px-4 py-5 text-right">
                        <button
                          onClick={() => {
                            setSelectedSeller(seller);
                            setRejectionReason("");
                            setError("");
                          }}
                          className="inline-flex items-center gap-2 rounded-lg border border-gray-200 px-3 py-2 text-xs font-semibold text-gray-600 transition hover:border-violet-200 hover:bg-violet-50 hover:text-violet-600"
                        >
                          <Eye size={15} />
                          Review
                        </button>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td
                      colSpan={5}
                      className="py-12 text-center text-sm text-gray-500"
                    >
                      No seller applications found.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          <p className="mt-5 text-sm text-gray-500">
            Showing {filteredSellers.length} of {sellers.length} applications
          </p>
        </section>
      </div>

      {/* Review Modal */}
      {selectedSeller && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/40 p-4"
          onClick={() => {
            if (!actionLoading) setSelectedSeller(null);
          }}
        >
          <div
            className="my-auto w-full max-w-lg rounded-2xl bg-white p-6 shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-5 flex items-center justify-between">
              <h2 className="text-lg font-bold text-gray-900">
                Seller Application
              </h2>

              <button
                onClick={() => setSelectedSeller(null)}
                disabled={actionLoading}
                className="rounded-lg p-2 text-gray-400 hover:bg-gray-100"
                aria-label="Close modal"
              >
                <X size={19} />
              </button>
            </div>

            <div className="mb-6 space-y-4 rounded-xl bg-slate-50 p-5">
              <div>
                <p className="text-xs text-gray-400">Seller Name</p>
                <p className="mt-1 font-semibold text-gray-900">
                  {selectedSeller.name}
                </p>
              </div>

              <div>
                <p className="text-xs text-gray-400">Email Address</p>
                <p className="mt-1 flex items-center gap-2 text-sm text-gray-700">
                  <Mail size={15} />
                  {selectedSeller.email}
                </p>
              </div>

              <div>
                <p className="text-xs text-gray-400">Store Name</p>
                <p className="mt-1 flex items-center gap-2 font-semibold text-gray-900">
                  <Store size={16} />
                  {selectedSeller.storeName}
                </p>
              </div>

              <div>
                <p className="text-xs text-gray-400">Store Description</p>
                <p className="mt-1 text-sm leading-6 text-gray-700">
                  {selectedSeller.storeDescription}
                </p>
              </div>

              <div>
                <p className="text-xs text-gray-400">Location</p>
                <p className="mt-1 text-sm text-gray-700">
                  {selectedSeller.address || "Not provided"}
                </p>
              </div>

              <div>
                <p className="text-xs text-gray-400">Applied On</p>
                <p className="mt-1 text-sm text-gray-700">
                  {formatDate(selectedSeller.createdAt)}
                </p>
              </div>

              <div>
                <p className="text-xs text-gray-400">Current Status</p>
                <p className="mt-1 text-sm font-semibold capitalize text-violet-600">
                  {selectedSeller.status}
                </p>
              </div>

              {selectedSeller.rejectionReason && (
                <div>
                  <p className="text-xs text-gray-400">Rejection Reason</p>
                  <p className="mt-1 text-sm text-red-600">
                    {selectedSeller.rejectionReason}
                  </p>
                </div>
              )}
            </div>

            {selectedSeller.status === "pending" && (
              <>
                <div className="mb-4">
                  <label
                    htmlFor="rejectionReason"
                    className="mb-2 block text-sm font-medium text-gray-700"
                  >
                    Rejection Reason (required when rejecting)
                  </label>

                  <textarea
                    id="rejectionReason"
                    value={rejectionReason}
                    onChange={(e) => setRejectionReason(e.target.value)}
                    rows={3}
                    placeholder="Explain why this application is rejected..."
                    className="w-full rounded-xl border border-gray-200 p-3 text-sm outline-none focus:border-violet-500 focus:ring-2 focus:ring-violet-100"
                  />
                </div>

                <div className="grid gap-3 sm:grid-cols-2">
                  <button
                    onClick={() => void updateStatus("approved")}
                    disabled={actionLoading}
                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-emerald-700 disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    {actionLoading && (
                      <Loader2 size={16} className="animate-spin" />
                    )}
                    Approve Seller
                  </button>

                  <button
                    onClick={() => void updateStatus("rejected")}
                    disabled={actionLoading || !rejectionReason.trim()}
                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-red-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    Reject Application
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      )}
    </main>
  );
}
