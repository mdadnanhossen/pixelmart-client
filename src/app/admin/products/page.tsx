"use client";

import { Suspense, useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  Search,
  Package,
  ArrowLeft,
  Eye,
  CheckCircle2,
  XCircle,
  Clock3,
  Filter,
  Loader2,
  RefreshCw,
  ChevronLeft,
  ChevronRight,
  Archive,
  Undo2,
  Tag,
  User,
  Calendar,
  AlertTriangle,
  ImageOff,
} from "lucide-react";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { toast } from "@/components/ui/toast";
import { getApiErrorMessage } from "@/lib/api";
import ProductThumbnail from "@/components/products/product-thumbnail";
import {
  productService,
  type Product,
  type ProductStatus,
} from "@/services/product.service";

type StatusFilter = ProductStatus | "all";

const statusStyles: Record<ProductStatus, string> = {
  approved: "bg-emerald-50 text-emerald-700",
  pending: "bg-amber-50 text-amber-700",
  rejected: "bg-rose-50 text-rose-700",
  archived: "bg-slate-100 text-slate-600",
};

const statusLabels: Record<ProductStatus, string> = {
  pending: "Pending",
  approved: "Approved",
  rejected: "Rejected",
  archived: "Archived",
};

// Mirrors the server-side transition rules so the UI only offers
// actions that the API actually accepts.
const ALLOWED_TRANSITIONS: Record<ProductStatus, ProductStatus[]> = {
  pending: ["approved", "rejected", "archived"],
  approved: ["archived", "rejected"],
  rejected: ["approved", "pending"],
  archived: ["pending", "approved"],
};

const ACTION_META: Record<
  ProductStatus,
  { label: string; confirmTitle: string; confirmBody: string; button: string }
> = {
  approved: {
    label: "Approve",
    confirmTitle: "Approve this product?",
    confirmBody:
      "The product will be published and become visible in Explore and category pages.",
    button: "bg-emerald-600 hover:bg-emerald-700",
  },
  rejected: {
    label: "Reject",
    confirmTitle: "Reject this product?",
    confirmBody: "A rejection reason is required and will be shared with the seller.",
    button: "bg-rose-600 hover:bg-rose-700",
  },
  archived: {
    label: "Archive",
    confirmTitle: "Archive this product?",
    confirmBody:
      "The product will be hidden from the public marketplace until it is restored.",
    button: "bg-slate-600 hover:bg-slate-700",
  },
  pending: {
    label: "Send to Review",
    confirmTitle: "Send back to review?",
    confirmBody: "The product will re-enter the moderation queue as pending.",
    button: "bg-amber-600 hover:bg-amber-700",
  },
};

const FILTERS: { value: StatusFilter; label: string }[] = [
  { value: "all", label: "All" },
  { value: "pending", label: "Pending" },
  { value: "approved", label: "Approved" },
  { value: "rejected", label: "Rejected" },
  { value: "archived", label: "Archived" },
];

const categoryNameOf = (product: Product) =>
  typeof product.categoryId === "object"
    ? product.categoryId?.name || "Uncategorized"
    : "Uncategorized";

const sellerNameOf = (product: Product) =>
  typeof product.sellerId === "object"
    ? product.sellerId.storeName ||
      product.sellerId.name ||
      "Independent Seller"
    : "Independent Seller";

const formatDate = (value?: string) =>
  value
    ? new Date(value).toLocaleDateString(undefined, {
        year: "numeric",
        month: "short",
        day: "numeric",
      })
    : "—";

function AdminProductsContent() {
  // Deep-link support: /admin/products?status=pending opens the matching
  // moderation tab (used by the dashboard's pending-actions card).
  const searchParams = useSearchParams();
  const statusParam = searchParams.get("status");
  const initialStatus: StatusFilter = FILTERS.some(
    (filter) => filter.value === statusParam
  )
    ? (statusParam as StatusFilter)
    : "all";

  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [statusCounts, setStatusCounts] = useState({
    pending: 0,
    approved: 0,
    rejected: 0,
    archived: 0,
    total: 0,
  });
  const [pagination, setPagination] = useState({
    total: 0,
    page: 1,
    limit: 12,
    totalPages: 0,
  });

  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<StatusFilter>(initialStatus);
  const [page, setPage] = useState(1);

  const [reviewProduct, setReviewProduct] = useState<Product | null>(null);
  const [reviewLoading, setReviewLoading] = useState(false);
  const [activeImage, setActiveImage] = useState(0);

  const [pendingAction, setPendingAction] = useState<{
    product: Product;
    target: ProductStatus;
  } | null>(null);
  const [rejectReason, setRejectReason] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [quickActionId, setQuickActionId] = useState<string | null>(null);

  // Debounce the search term. The page only resets when the term really
  // changes, so pausing on an unchanged value cannot yank the user back
  // to page 1.
  useEffect(() => {
    const timer = setTimeout(() => {
      const next = search.trim();

      if (next !== debouncedSearch) {
        setDebouncedSearch(next);
        setPage(1);
      }
    }, 350);

    return () => clearTimeout(timer);
  }, [search, debouncedSearch]);

  // Pure data loader — no setState, so the effect below can call it.
  const loadProducts = useCallback(async () => {
    const response = await productService.getAllProductsForAdmin({
      status: statusFilter === "all" ? undefined : statusFilter,
      search: debouncedSearch || undefined,
      page,
      limit: 12,
    });

    return response;
  }, [statusFilter, debouncedSearch, page]);

  // Fetches and applies state. Only event handlers call this (refresh,
  // retry, after moderation actions) — the effect below applies state
  // itself so no setState-bearing function runs synchronously from it.
  const fetchProducts = useCallback(async () => {
    setLoading(true);
    setError("");

    try {
      const response = await loadProducts();

      setProducts(response.data);
      setPagination(response.pagination);
      setStatusCounts(response.statusCounts);
    } catch (err) {
      setError(getApiErrorMessage(err, "Failed to load products."));
    } finally {
      setLoading(false);
    }
  }, [loadProducts]);

  // Load for the current filters/page. `loading` starts as true; the
  // active flag prevents state updates if the page unmounts mid-request.
  useEffect(() => {
    let active = true;

    const run = async () => {
      setLoading(true);

      try {
        const response = await loadProducts();

        if (active) {
          setProducts(response.data);
          setPagination(response.pagination);
          setStatusCounts(response.statusCounts);
          setError("");
        }
      } catch (err) {
        if (active) {
          setError(getApiErrorMessage(err, "Failed to load products."));
        }
      } finally {
        if (active) setLoading(false);
      }
    };

    void run();

    return () => {
      active = false;
    };
  }, [loadProducts]);

  const openReview = useCallback(async (product: Product) => {
    setReviewProduct(product);
    setActiveImage(0);
    setReviewLoading(true);

    try {
      const response = await productService.getProductForAdmin(product._id);
      setReviewProduct(response.data);
    } catch (err) {
      toast.add({
        type: "error",
        title: "Could not load full details",
        description: getApiErrorMessage(err),
      });
    } finally {
      setReviewLoading(false);
    }
  }, []);

  const availableActions = useMemo(() => {
    if (!reviewProduct) return [];
    return ALLOWED_TRANSITIONS[reviewProduct.status] ?? [];
  }, [reviewProduct]);

  const startAction = (product: Product, target: ProductStatus) => {
    setRejectReason("");
    setPendingAction({ product, target });
  };

  const runAction = async () => {
    if (!pendingAction) return;

    const { product, target } = pendingAction;
    const reason = target === "rejected" ? rejectReason.trim() : undefined;

    if (target === "rejected" && (reason?.length ?? 0) < 10) {
      toast.add({
        type: "error",
        title: "Rejection reason required",
        description: "Please provide at least 10 characters.",
      });
      return;
    }

    setSubmitting(true);
    try {
      await productService.updateProductStatus(product._id, {
        status: target,
        rejectionReason: reason,
      });

      toast.add({
        type: "success",
        title: `Product ${statusLabels[target].toLowerCase()}`,
        description: `"${product.title}" is now ${statusLabels[target].toLowerCase()}.`,
      });

      setPendingAction(null);
      setRejectReason("");

      await fetchProducts();

      if (reviewProduct?._id === product._id) {
        try {
          const detail = await productService.getProductForAdmin(product._id);
          setReviewProduct(detail.data);
        } catch {
          // Keep showing the previously loaded details.
        }
      }
    } catch (err) {
      toast.add({
        type: "error",
        title: "Status update failed",
        description: getApiErrorMessage(err),
      });
    } finally {
      setSubmitting(false);
    }
  };

  const quickApprove = async (product: Product) => {
    setQuickActionId(product._id);
    try {
      await productService.updateProductStatus(product._id, {
        status: "approved",
      });

      toast.add({
        type: "success",
        title: "Product approved",
        description: `"${product.title}" is now live.`,
      });

      await fetchProducts();
    } catch (err) {
      toast.add({
        type: "error",
        title: "Approval failed",
        description: getApiErrorMessage(err),
      });
    } finally {
      setQuickActionId(null);
    }
  };

  const galleryImages = useMemo(() => {
    if (!reviewProduct) return [];
    const images = [reviewProduct.thumbnail, ...(reviewProduct.previewImages ?? [])];
    return images.filter(
      (image, index, all): image is string =>
        Boolean(image) && all.indexOf(image) === index
    );
  }, [reviewProduct]);

  return (
    <main className="min-h-screen bg-slate-50 px-4 py-8 sm:px-6 lg:px-10">
      <div className="mx-auto max-w-7xl space-y-8">
        {/* Header */}
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <Link
              href="/admin"
              className="mb-4 inline-flex items-center gap-2 text-sm text-slate-500 transition hover:text-violet-600"
            >
              <ArrowLeft size={16} />
              Back to Dashboard
            </Link>

            <h1 className="text-3xl font-bold tracking-tight text-slate-900">
              Product Moderation
            </h1>
            <p className="mt-2 text-sm text-slate-500">
              Review, approve and manage marketplace products.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-medium text-slate-600 shadow-sm">
              <Package size={18} className="text-violet-600" />
              {loading ? "—" : statusCounts.total} Total Products
            </div>

            <button
              type="button"
              onClick={() => {
                setLoading(true);
                setError("");
                void fetchProducts();
              }}
              disabled={loading}
              title="Refresh products"
              className="inline-flex h-12 items-center justify-center rounded-xl border border-slate-200 bg-white px-4 text-slate-500 transition hover:bg-slate-50 disabled:opacity-50"
            >
              <RefreshCw size={17} className={loading ? "animate-spin" : ""} />
            </button>
          </div>
        </div>

        {/* Statistics */}
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-5">
          <StatCard
            title="Total Products"
            value={loading ? "—" : statusCounts.total}
            icon={<Package size={20} />}
            color="bg-violet-50 text-violet-600"
          />
          <StatCard
            title="Pending Review"
            value={loading ? "—" : statusCounts.pending}
            icon={<Clock3 size={20} />}
            color="bg-amber-50 text-amber-600"
          />
          <StatCard
            title="Approved"
            value={loading ? "—" : statusCounts.approved}
            icon={<CheckCircle2 size={20} />}
            color="bg-emerald-50 text-emerald-600"
          />
          <StatCard
            title="Rejected"
            value={loading ? "—" : statusCounts.rejected}
            icon={<XCircle size={20} />}
            color="bg-rose-50 text-rose-600"
          />
          <StatCard
            title="Archived"
            value={loading ? "—" : statusCounts.archived}
            icon={<Archive size={20} />}
            color="bg-slate-100 text-slate-600"
          />
        </div>

        {/* Error */}
        {error && (
          <div className="flex items-center justify-between gap-3 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
            <p>{error}</p>
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => {
                  setLoading(true);
                  setError("");
                  void fetchProducts();
                }}
                className="font-semibold hover:underline"
              >
                Try Again
              </button>
              <button
                type="button"
                onClick={() => setError("")}
                aria-label="Dismiss error"
              >
                <span aria-hidden="true">×</span>
              </button>
            </div>
          </div>
        )}

        {/* Product Table */}
        <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
          <div className="flex flex-col gap-4 border-b border-slate-100 p-5 xl:flex-row xl:items-center xl:justify-between">
            <div>
              <h2 className="text-lg font-semibold text-slate-900">
                All Products
              </h2>
              <p className="mt-1 text-sm text-slate-500">
                Review product submissions and approval status.
              </p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
              <div className="relative">
                <Search
                  size={17}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                />
                <input
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search by product title..."
                  className="h-11 w-full rounded-xl border border-slate-200 bg-slate-50 pl-10 pr-4 text-sm outline-none transition focus:border-violet-400 focus:bg-white sm:w-60"
                />
              </div>
            </div>
          </div>

          {/* Status filter tabs */}
          <div className="flex flex-wrap gap-2 border-b border-slate-100 px-5 py-3">
            <Filter size={16} className="mr-1 self-center text-slate-400" />
            {FILTERS.map((filter) => {
              const count =
                filter.value === "all"
                  ? statusCounts.total
                  : statusCounts[filter.value];

              const isActive = statusFilter === filter.value;

              return (
                <button
                  key={filter.value}
                  type="button"
                  onClick={() => {
                    setStatusFilter(filter.value);
                    setPage(1);
                  }}
                  className={`rounded-full px-4 py-1.5 text-xs font-semibold transition ${
                    isActive
                      ? "bg-violet-600 text-white shadow-sm"
                      : "border border-slate-200 bg-white text-slate-600 hover:border-violet-200 hover:text-violet-600"
                  }`}
                >
                  {filter.label}
                  <span
                    className={`ml-1.5 ${isActive ? "text-violet-200" : "text-slate-400"}`}
                  >
                    {loading ? "…" : count}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[900px] text-left text-sm">
              <thead className="bg-slate-50 text-xs uppercase tracking-wider text-slate-500">
                <tr>
                  <th className="px-6 py-4 font-semibold">Product</th>
                  <th className="px-6 py-4 font-semibold">Seller</th>
                  <th className="px-6 py-4 font-semibold">Category</th>
                  <th className="px-6 py-4 font-semibold">Price</th>
                  <th className="px-6 py-4 font-semibold">Submitted</th>
                  <th className="px-6 py-4 font-semibold">Status</th>
                  <th className="px-6 py-4 text-right font-semibold">
                    Actions
                  </th>
                </tr>
              </thead>

              <tbody className="divide-y divide-slate-100">
                {loading &&
                  Array.from({ length: 6 }).map((_, index) => (
                    <tr key={index} className="animate-pulse">
                      <td colSpan={7} className="px-6 py-5">
                        <div className="flex items-center gap-4">
                          <div className="h-11 w-11 rounded-xl bg-slate-100" />
                          <div className="h-4 flex-1 rounded bg-slate-100" />
                        </div>
                      </td>
                    </tr>
                  ))}

                {!loading &&
                  products.map((product) => (
                    <tr
                      key={product._id}
                      className="transition hover:bg-slate-50/80"
                    >
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <div className="flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-violet-50">
                            <ProductThumbnail
                              src={product.thumbnail}
                              alt={product.title}
                              imgClassName="h-full w-full object-cover"
                              fallback={
                                <Package size={19} className="text-violet-600" />
                              }
                            />
                          </div>
                          <div className="min-w-0">
                            <p
                              className="truncate font-semibold text-slate-800"
                              title={product.title}
                            >
                              {product.title}
                            </p>
                            <p className="truncate text-xs text-slate-400">
                              {product.tags?.slice(0, 3).join(" · ")}
                            </p>
                          </div>
                        </div>
                      </td>

                      <td className="px-6 py-4 text-slate-600">
                        {sellerNameOf(product)}
                      </td>

                      <td className="px-6 py-4 text-slate-600">
                        {categoryNameOf(product)}
                      </td>

                      <td className="px-6 py-4 font-semibold text-slate-800">
                        ${product.price}
                        {typeof product.discountPrice === "number" &&
                          product.discountPrice < product.price && (
                            <span className="ml-1 text-xs font-normal text-emerald-600">
                              (${product.discountPrice})
                            </span>
                          )}
                      </td>

                      <td className="px-6 py-4 text-slate-500">
                        {formatDate(product.createdAt)}
                      </td>

                      <td className="px-6 py-4">
                        <span
                          className={`rounded-full px-3 py-1.5 text-xs font-semibold ${statusStyles[product.status]}`}
                        >
                          {statusLabels[product.status]}
                        </span>
                      </td>

                      <td className="px-6 py-4">
                        <div className="flex justify-end gap-2">
                          <button
                            type="button"
                            onClick={() => void openReview(product)}
                            title="Review product"
                            className="rounded-lg border border-slate-200 p-2 text-slate-500 transition hover:border-violet-200 hover:bg-violet-50 hover:text-violet-600"
                          >
                            <Eye size={16} />
                          </button>

                          {product.status === "pending" && (
                            <button
                              type="button"
                              onClick={() => void quickApprove(product)}
                              disabled={quickActionId === product._id}
                              title="Approve product"
                              className="rounded-lg border border-emerald-100 p-2 text-emerald-600 transition hover:bg-emerald-50 disabled:opacity-50"
                            >
                              {quickActionId === product._id ? (
                                <Loader2 size={16} className="animate-spin" />
                              ) : (
                                <CheckCircle2 size={16} />
                              )}
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))}

                {!loading && products.length === 0 && (
                  <tr>
                    <td
                      colSpan={7}
                      className="px-6 py-16 text-center text-slate-500"
                    >
                      <Package
                        size={32}
                        className="mx-auto mb-3 text-slate-300"
                      />
                      <h3 className="font-semibold text-slate-700">
                        {pagination.total === 0 &&
                        statusFilter === "all" &&
                        !debouncedSearch
                          ? "No products submitted yet"
                          : "No products found"}
                      </h3>
                      <p className="mt-1 text-sm text-slate-500">
                        {pagination.total === 0 &&
                        statusFilter === "all" &&
                        !debouncedSearch
                          ? "Products submitted by sellers will appear here for review."
                          : "Try another search or status filter."}
                      </p>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          <div className="flex flex-col gap-3 border-t border-slate-100 px-6 py-4 text-sm text-slate-500 sm:flex-row sm:items-center sm:justify-between">
            <p>
              {loading
                ? "Loading…"
                : `Showing ${products.length} of ${pagination.total} products`}
            </p>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setPage((current) => Math.max(1, current - 1))}
                disabled={loading || page <= 1}
                className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-600 transition hover:bg-slate-50 disabled:opacity-40"
              >
                <ChevronLeft size={15} />
                Prev
              </button>

              <span className="text-xs font-medium text-slate-500">
                Page {pagination.page} of{" "}
                {Math.max(1, pagination.totalPages)}
              </span>

              <button
                type="button"
                onClick={() =>
                  setPage((current) =>
                    Math.min(Math.max(1, pagination.totalPages), current + 1)
                  )
                }
                disabled={loading || page >= pagination.totalPages}
                className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-600 transition hover:bg-slate-50 disabled:opacity-40"
              >
                Next
                <ChevronRight size={15} />
              </button>
            </div>
          </div>
        </section>
      </div>

      {/* Review Modal */}
      <Dialog
        open={Boolean(reviewProduct)}
        onOpenChange={(open) => !open && setReviewProduct(null)}
      >
        <DialogContent className="max-h-[88vh] max-w-3xl overflow-y-auto">
          {reviewProduct && (
            <>
              <DialogHeader>
                <div className="flex items-start justify-between gap-4 pr-8">
                  <div>
                    <DialogTitle className="text-lg font-bold text-slate-900">
                      {reviewProduct.title}
                    </DialogTitle>
                    <DialogDescription>
                      Submitted by {sellerNameOf(reviewProduct)} on{" "}
                      {formatDate(reviewProduct.createdAt)}
                    </DialogDescription>
                  </div>

                  <span
                    className={`shrink-0 rounded-full px-3 py-1.5 text-xs font-semibold ${statusStyles[reviewProduct.status]}`}
                  >
                    {statusLabels[reviewProduct.status]}
                  </span>
                </div>
              </DialogHeader>

              {reviewLoading && (
                <div className="flex items-center gap-2 text-sm text-slate-500">
                  <Loader2 size={15} className="animate-spin text-violet-600" />
                  Loading full details…
                </div>
              )}

              {/* Image gallery */}
              {galleryImages.length > 0 ? (
                <div>
                  <div className="flex aspect-video w-full items-center justify-center overflow-hidden rounded-xl border border-slate-200 bg-slate-50">
                    <ProductThumbnail
                      src={galleryImages[activeImage] ?? galleryImages[0]}
                      alt={reviewProduct.title}
                      imgClassName="h-full w-full object-contain"
                      fallback={
                        <span className="flex h-full w-full flex-col items-center justify-center gap-2">
                          <ImageOff size={34} className="text-slate-300" />
                          <p className="text-sm text-slate-400">
                            Preview image unavailable
                          </p>
                        </span>
                      }
                    />
                  </div>

                  {galleryImages.length > 1 && (
                    <div className="mt-3 flex gap-2 overflow-x-auto">
                      {galleryImages.map((image, index) => (
                        <button
                          key={`${image}-${index}`}
                          type="button"
                          onClick={() => setActiveImage(index)}
                          className={`h-14 w-14 shrink-0 overflow-hidden rounded-lg border-2 transition ${
                            index === activeImage
                              ? "border-violet-600"
                              : "border-transparent opacity-70 hover:opacity-100"
                          }`}
                        >
                          <ProductThumbnail
                            src={image}
                            alt={`Preview ${index + 1}`}
                            imgClassName="h-full w-full object-cover"
                            fallback={
                              <span className="flex h-full w-full items-center justify-center bg-slate-100">
                                <ImageOff
                                  size={16}
                                  className="text-slate-300"
                                />
                              </span>
                            }
                          />
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              ) : (
                <div className="flex aspect-video w-full flex-col items-center justify-center rounded-xl border border-dashed border-slate-200 bg-slate-50">
                  <ImageOff size={34} className="text-slate-300" />
                  <p className="mt-2 text-sm text-slate-400">
                    No preview image available
                  </p>
                </div>
              )}

              {/* Details */}
              <div className="space-y-4 rounded-xl bg-slate-50 p-4 text-sm">
                <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
                  <DetailItem
                    icon={<Tag size={14} />}
                    label="Category"
                    value={categoryNameOf(reviewProduct)}
                  />
                  <DetailItem
                    icon={<User size={14} />}
                    label="Seller"
                    value={sellerNameOf(reviewProduct)}
                  />
                  <DetailItem
                    icon={<Package size={14} />}
                    label="Price"
                    value={
                      typeof reviewProduct.discountPrice === "number" &&
                      reviewProduct.discountPrice < reviewProduct.price
                        ? `$${reviewProduct.discountPrice} (was $${reviewProduct.price})`
                        : `$${reviewProduct.price}`
                    }
                  />
                  <DetailItem
                    icon={<Calendar size={14} />}
                    label="Submitted"
                    value={formatDate(reviewProduct.createdAt)}
                  />
                </div>

                <div>
                  <p className="text-slate-500">Description</p>
                  <p className="mt-1 leading-6 text-slate-700">
                    {reviewProduct.description}
                  </p>
                </div>

                {reviewProduct.features?.length > 0 && (
                  <div>
                    <p className="text-slate-500">Features</p>
                    <ul className="mt-1 grid gap-1.5 text-slate-700 sm:grid-cols-2">
                      {reviewProduct.features.map((feature, index) => (
                        <li
                          key={index}
                          className="flex items-start gap-2"
                        >
                          <CheckCircle2
                            size={14}
                            className="mt-1 shrink-0 text-emerald-600"
                          />
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {reviewProduct.tags?.length > 0 && (
                  <div>
                    <p className="text-slate-500">Tags</p>
                    <div className="mt-2 flex flex-wrap gap-2">
                      {reviewProduct.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full bg-white px-3 py-1 text-xs font-medium text-slate-600 ring-1 ring-slate-200"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {reviewProduct.status === "rejected" &&
                  reviewProduct.rejectionReason && (
                    <div className="rounded-xl border border-rose-200 bg-rose-50 p-3">
                      <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-rose-700">
                        <AlertTriangle size={14} />
                        Rejection reason
                      </p>
                      <p className="mt-1.5 text-sm text-rose-800">
                        {reviewProduct.rejectionReason}
                      </p>
                    </div>
                  )}
              </div>

              {/* Actions */}
              <DialogFooter>
                <button
                  type="button"
                  onClick={() => setReviewProduct(null)}
                  className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm font-semibold text-slate-600 transition hover:bg-slate-50 sm:w-auto"
                >
                  Close
                </button>

                {availableActions.map((target) => {
                  const meta = ACTION_META[target];

                  return (
                    <button
                      key={target}
                      type="button"
                      onClick={() => startAction(reviewProduct, target)}
                      className={`flex w-full items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold text-white transition disabled:opacity-60 sm:w-auto ${meta.button}`}
                    >
                      {target === "approved" && <CheckCircle2 size={16} />}
                      {target === "rejected" && <XCircle size={16} />}
                      {target === "archived" && <Archive size={16} />}
                      {target === "pending" && <Undo2 size={16} />}
                      {meta.label}
                    </button>
                  );
                })}
              </DialogFooter>
            </>
          )}
        </DialogContent>
      </Dialog>

      {/* Confirm / Reject Dialog */}
      <Dialog
        open={Boolean(pendingAction)}
        onOpenChange={(open) => {
          if (!open && !submitting) {
            setPendingAction(null);
            setRejectReason("");
          }
        }}
      >
        <DialogContent className="max-w-md">
          {pendingAction && (
            <>
              <DialogHeader>
                <DialogTitle className="text-lg font-bold text-slate-900">
                  {ACTION_META[pendingAction.target].confirmTitle}
                </DialogTitle>
                <DialogDescription>
                  {ACTION_META[pendingAction.target].confirmBody}
                </DialogDescription>
              </DialogHeader>

              <div className="rounded-xl border border-slate-100 bg-slate-50 p-3 text-sm">
                <p className="font-semibold text-slate-800">
                  {pendingAction.product.title}
                </p>
                <p className="mt-0.5 text-xs text-slate-500">
                  {sellerNameOf(pendingAction.product)} ·{" "}
                  {categoryNameOf(pendingAction.product)} · $
                  {pendingAction.product.price}
                </p>
              </div>

              {pendingAction.target === "rejected" && (
                <div>
                  <label className="mb-2 block text-sm font-medium text-slate-700">
                    Rejection reason *
                  </label>
                  <textarea
                    rows={4}
                    value={rejectReason}
                    onChange={(e) => setRejectReason(e.target.value)}
                    placeholder="Explain what needs to be fixed (minimum 10 characters)..."
                    maxLength={500}
                    className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none transition focus:border-violet-400"
                  />
                  <p
                    className={`mt-1.5 text-xs ${
                      rejectReason.trim().length >= 10
                        ? "text-emerald-600"
                        : "text-slate-400"
                    }`}
                  >
                    {rejectReason.trim().length}/500 characters (minimum 10)
                  </p>
                </div>
              )}

              <DialogFooter>
                <button
                  type="button"
                  disabled={submitting}
                  onClick={() => {
                    setPendingAction(null);
                    setRejectReason("");
                  }}
                  className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm font-semibold text-slate-600 transition hover:bg-slate-50 disabled:opacity-50 sm:w-auto"
                >
                  Cancel
                </button>

                <button
                  type="button"
                  disabled={
                    submitting ||
                    (pendingAction.target === "rejected" &&
                      rejectReason.trim().length < 10)
                  }
                  onClick={() => void runAction()}
                  className={`flex w-full items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold text-white transition disabled:cursor-not-allowed disabled:opacity-50 sm:w-auto ${
                    ACTION_META[pendingAction.target].button
                  }`}
                >
                  {submitting && (
                    <Loader2 size={16} className="animate-spin" />
                  )}
                  {ACTION_META[pendingAction.target].label}
                </button>
              </DialogFooter>
            </>
          )}
        </DialogContent>
      </Dialog>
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
      <p className="mt-4 text-3xl font-bold tracking-tight text-slate-900">
        {value}
      </p>
    </div>
  );
}

function DetailItem({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
}) {
  return (
    <div>
      <p className="flex items-center gap-1.5 text-slate-500">
        <span className="text-slate-400">{icon}</span>
        {label}
      </p>
      <p className="mt-1 font-medium text-slate-800">{value}</p>
    </div>
  );
}

export default function AdminProductsPage() {
  return (
    <Suspense
      fallback={
        <main className="min-h-screen bg-slate-50">
          <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
            <div className="h-8 w-40 animate-pulse rounded-lg bg-slate-200" />
            <div className="mt-6 h-9 w-72 animate-pulse rounded-lg bg-slate-200" />

            <div className="mt-8 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
              {Array.from({ length: 6 }).map((_, index) => (
                <div
                  key={index}
                  className="h-28 animate-pulse rounded-2xl border border-slate-100 bg-white shadow-sm"
                />
              ))}
            </div>
          </div>
        </main>
      }
    >
      <AdminProductsContent />
    </Suspense>
  );
}
