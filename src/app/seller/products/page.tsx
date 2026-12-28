
"use client";

import Link from "next/link";
import { useCallback, useEffect, useMemo, useState } from "react";
import {
  Plus,
  Search,
  Package,
  Eye,
  Pencil,
  Archive,
  ArrowLeft,
  Clock,
  CheckCircle2,
  XCircle,
  RefreshCw,
} from "lucide-react";

import Navbar from "@/components/layout/navbar";
import Footer from "@/components/layout/footer";
import ProductThumbnail from "@/components/products/product-thumbnail";
import apiRequest, { type ApiResponse } from "@/lib/api";

type ProductStatus = "pending" | "approved" | "rejected" | "archived";

interface Product {
  _id: string;
  title: string;
  description: string;
  price: number;
  discountPrice?: number;
  thumbnail: string;
  status: ProductStatus;
  rejectionReason?: string;
  categoryId:
    | {
        _id?: string;
        name?: string;
        slug?: string;
      }
    | string;
  createdAt?: string;
}

const statusStyles: Record<ProductStatus, string> = {
  approved: "bg-emerald-50 text-emerald-700",
  pending: "bg-amber-50 text-amber-700",
  rejected: "bg-red-50 text-red-700",
  archived: "bg-slate-100 text-slate-600",
};

const statusLabels: Record<ProductStatus, string> = {
  approved: "Approved",
  pending: "Pending",
  rejected: "Rejected",
  archived: "Archived",
};

export default function SellerProductsPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [archivingId, setArchivingId] = useState<string | null>(null);

  const fetchProducts = useCallback(async () => {
    try {
      setLoading(true);
      setError("");

      const response = await apiRequest<ApiResponse<Product[]>>(
        "/api/v1/products/my-products"
      );

      setProducts(response.data);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Unable to load your products."
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void fetchProducts();
  }, [fetchProducts]);

  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const matchesSearch = product.title
        .toLowerCase()
        .includes(search.toLowerCase());

      const matchesFilter =
        filter === "all" || product.status === filter;

      return matchesSearch && matchesFilter;
    });
  }, [products, search, filter]);

  const stats = [
    {
      label: "Total Products",
      value: products.length,
      icon: Package,
      color: "text-violet-600",
    },
    {
      label: "Approved",
      value: products.filter((p) => p.status === "approved").length,
      icon: CheckCircle2,
      color: "text-emerald-600",
    },
    {
      label: "Pending Review",
      value: products.filter((p) => p.status === "pending").length,
      icon: Clock,
      color: "text-amber-600",
    },
    {
      label: "Rejected",
      value: products.filter((p) => p.status === "rejected").length,
      icon: XCircle,
      color: "text-red-600",
    },
  ];

  const handleArchive = async (productId: string) => {
    const confirmed = window.confirm(
      "Are you sure you want to archive this product?"
    );

    if (!confirmed) return;

    try {
      setArchivingId(productId);
      setError("");

      await apiRequest<ApiResponse<Product>>(
        `/api/v1/products/my-products/${productId}/archive`,
        {
          method: "PATCH",
        }
      );

      await fetchProducts();
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Unable to archive product."
      );
    } finally {
      setArchivingId(null);
    }
  };

  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-slate-50 px-4 py-10">
        <div className="mx-auto max-w-7xl">
          <Link
            href="/seller"
            className="mb-6 inline-flex items-center gap-2 text-sm font-medium text-slate-500 hover:text-violet-600"
          >
            <ArrowLeft size={16} />
            Back to Dashboard
          </Link>

          <div className="mb-8 flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
            <div>
              <p className="mb-2 text-sm font-semibold text-violet-600">
                SELLER CENTER
              </p>
              <h1 className="text-3xl font-bold tracking-tight text-slate-900">
                My Products
              </h1>
              <p className="mt-2 text-slate-500">
                Manage and monitor your digital products.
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
            <div className="mb-6 flex flex-col gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700 sm:flex-row sm:items-center sm:justify-between">
              <p>{error}</p>
              <button
                onClick={() => void fetchProducts()}
                className="font-semibold hover:underline"
              >
                Try Again
              </button>
            </div>
          )}

          {/* Stats */}
          <section className="mb-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {stats.map((stat) => {
              const Icon = stat.icon;

              return (
                <div
                  key={stat.label}
                  className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
                >
                  <div className="mb-4 flex items-center justify-between">
                    <p className="text-sm text-slate-500">
                      {stat.label}
                    </p>
                    <Icon className={stat.color} size={21} />
                  </div>

                  <h2 className="text-2xl font-bold text-slate-900">
                    {loading ? "—" : stat.value}
                  </h2>
                </div>
              );
            })}
          </section>

          {/* Product List */}
          <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
            <div className="flex flex-col gap-4 border-b border-slate-100 p-5 lg:flex-row lg:items-center lg:justify-between">
              <div>
                <h2 className="text-lg font-bold text-slate-900">
                  Product Inventory
                </h2>
                <p className="mt-1 text-sm text-slate-500">
                  Your uploaded products and their approval status.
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
                    placeholder="Search products..."
                    className="w-full rounded-xl border border-slate-200 py-2.5 pl-10 pr-4 text-sm outline-none transition focus:border-violet-500 sm:w-60"
                  />
                </div>

                <select
                  value={filter}
                  onChange={(e) => setFilter(e.target.value)}
                  className="rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm outline-none focus:border-violet-500"
                >
                  <option value="all">All Status</option>
                  <option value="approved">Approved</option>
                  <option value="pending">Pending</option>
                  <option value="rejected">Rejected</option>
                  <option value="archived">Archived</option>
                </select>

                <button
                  onClick={() => void fetchProducts()}
                  disabled={loading}
                  title="Refresh products"
                  className="inline-flex items-center justify-center rounded-xl border border-slate-200 px-4 py-2.5 text-slate-600 transition hover:bg-slate-50 disabled:opacity-50"
                >
                  <RefreshCw
                    size={17}
                    className={loading ? "animate-spin" : ""}
                  />
                </button>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full min-w-[750px] text-left">
                <thead className="bg-slate-50 text-xs uppercase tracking-wider text-slate-500">
                  <tr>
                    <th className="px-6 py-4 font-semibold">Product</th>
                    <th className="px-6 py-4 font-semibold">Category</th>
                    <th className="px-6 py-4 font-semibold">Price</th>
                    <th className="px-6 py-4 font-semibold">Status</th>
                    <th className="px-6 py-4 text-right font-semibold">
                      Actions
                    </th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-slate-100">
                  {!loading &&
                    filteredProducts.map((product) => {
                      const categoryName =
                        typeof product.categoryId === "object"
                          ? product.categoryId?.name || "Uncategorized"
                          : "Uncategorized";

                      return (
                        <tr
                          key={product._id}
                          className="transition hover:bg-slate-50"
                        >
                          <td className="px-6 py-4">
                            <div className="flex items-center gap-3">
                              <div className="flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-violet-50">
                                <ProductThumbnail
                                  src={product.thumbnail}
                                  alt={product.title}
                                  imgClassName="h-full w-full object-cover"
                                  fallback={
                                    <Package
                                      className="text-violet-600"
                                      size={22}
                                    />
                                  }
                                />
                              </div>

                              <span className="font-semibold text-slate-800">
                                {product.title}
                              </span>
                            </div>
                          </td>

                          <td className="px-6 py-4 text-sm text-slate-500">
                            {categoryName}
                          </td>

                          <td className="px-6 py-4 text-sm font-semibold text-slate-800">
                            <div>${product.price.toFixed(2)}</div>
                            {product.discountPrice !== undefined &&
                              product.discountPrice < product.price && (
                                <p className="mt-1 text-xs font-normal text-emerald-600">
                                  Discount: ${product.discountPrice.toFixed(2)}
                                </p>
                              )}
                          </td>

                          <td className="px-6 py-4">
                            <span
                              className={`rounded-full px-3 py-1 text-xs font-semibold ${statusStyles[product.status]}`}
                            >
                              {statusLabels[product.status]}
                            </span>

                            {product.status === "rejected" &&
                              product.rejectionReason && (
                                <p
                                  title={product.rejectionReason}
                                  className="mt-1.5 max-w-56 text-xs leading-4 text-red-500"
                                >
                                  {product.rejectionReason}
                                </p>
                              )}
                          </td>

                          <td className="px-6 py-4">
                            <div className="flex items-center justify-end gap-2">
                              {(product.status === "pending" ||
                                product.status === "rejected") && (
                                <Link
                                  href={`/seller/products/${product._id}/edit`}
                                  title="Edit product"
                                  className="rounded-lg p-2 text-slate-500 transition hover:bg-violet-50 hover:text-violet-600"
                                >
                                  <Pencil size={16} />
                                </Link>
                              )}

                              {product.status !== "archived" && (
                                <button
                                  type="button"
                                  title="Archive product"
                                  disabled={archivingId === product._id}
                                  onClick={() =>
                                    void handleArchive(product._id)
                                  }
                                  className="rounded-lg p-2 text-slate-500 transition hover:bg-red-50 hover:text-red-600 disabled:opacity-50"
                                >
                                  <Archive size={17} />
                                </button>
                              )}
                            </div>
                          </td>
                        </tr>
                      );
                    })}
                </tbody>
              </table>

              {loading && (
                <div className="py-16 text-center">
                  <RefreshCw
                    size={28}
                    className="mx-auto mb-3 animate-spin text-violet-600"
                  />
                  <p className="text-sm text-slate-500">
                    Loading your products...
                  </p>
                </div>
              )}

              {!loading && filteredProducts.length === 0 && (
                <div className="py-16 text-center">
                  <Package
                    size={35}
                    className="mx-auto mb-3 text-slate-300"
                  />
                  <h3 className="font-semibold text-slate-800">
                    {products.length === 0
                      ? "No products yet"
                      : "No products found"}
                  </h3>
                  <p className="mt-1 text-sm text-slate-500">
                    {products.length === 0
                      ? "Start selling by adding your first digital product."
                      : "Try another search or status filter."}
                  </p>

                  {products.length === 0 && (
                    <Link
                      href="/seller/products/new"
                      className="mt-5 inline-flex items-center gap-2 rounded-xl bg-violet-600 px-5 py-3 text-sm font-semibold text-white hover:bg-violet-700"
                    >
                      <Plus size={17} />
                      Add Your First Product
                    </Link>
                  )}
                </div>
              )}
            </div>

            <div className="border-t border-slate-100 px-6 py-4 text-sm text-slate-500">
              Showing {loading ? "—" : filteredProducts.length} of{" "}
              {loading ? "—" : products.length} products
            </div>
          </section>
        </div>
      </main>

      <Footer />
    </>
  );
}
