
"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Search,
  Star,
  MessageSquare,
  Eye,
  EyeOff,
  Trash2,
  X,
  CheckCircle2,
  Flag,
} from "lucide-react";

type Review = {
  id: number;
  customer: string;
  email: string;
  product: string;
  seller: string;
  rating: number;
  comment: string;
  date: string;
  visible: boolean;
};

const initialReviews: Review[] = [
  {
    id: 1,
    customer: "Rahim Ahmed",
    email: "rahim@example.com",
    product: "Modern Dashboard UI Kit",
    seller: "Pixel Studio",
    rating: 5,
    comment:
      "Excellent quality and very clean design. The components are easy to customize.",
    date: "Dec 18, 2026",
    visible: true,
  },
  {
    id: 2,
    customer: "Nusrat Jahan",
    email: "nusrat@example.com",
    product: "Creative Agency Website",
    seller: "DesignCraft",
    rating: 4,
    comment:
      "Great template with a modern layout. Documentation could be more detailed.",
    date: "Dec 17, 2026",
    visible: true,
  },
  {
    id: 3,
    customer: "Sabbir Hossain",
    email: "sabbir@example.com",
    product: "Premium Icon Collection",
    seller: "IconLab",
    rating: 5,
    comment:
      "Beautiful icons and a huge collection. Definitely worth the price.",
    date: "Dec 16, 2026",
    visible: true,
  },
  {
    id: 4,
    customer: "Ayesha Rahman",
    email: "ayesha@example.com",
    product: "Developer Portfolio Kit",
    seller: "CodeCanvas",
    rating: 2,
    comment:
      "The product did not meet my expectations. Some sections were difficult to edit.",
    date: "Dec 15, 2026",
    visible: false,
  },
  {
    id: 5,
    customer: "Tanvir Hasan",
    email: "tanvir@example.com",
    product: "Professional Font Bundle",
    seller: "TypeStudio",
    rating: 5,
    comment:
      "Very professional font collection. The files worked perfectly.",
    date: "Dec 14, 2026",
    visible: true,
  },
];

export default function AdminReviewsPage() {
  const [reviews, setReviews] = useState(initialReviews);
  const [search, setSearch] = useState("");
  const [ratingFilter, setRatingFilter] = useState("All");
  const [visibilityFilter, setVisibilityFilter] = useState("All");
  const [selectedReview, setSelectedReview] = useState<Review | null>(null);

  const filteredReviews = useMemo(() => {
    const query = search.toLowerCase();

    return reviews.filter((review) => {
      const matchesSearch =
        review.customer.toLowerCase().includes(query) ||
        review.product.toLowerCase().includes(query) ||
        review.seller.toLowerCase().includes(query) ||
        review.comment.toLowerCase().includes(query);

      const matchesRating =
        ratingFilter === "All" || review.rating === Number(ratingFilter);

      const matchesVisibility =
        visibilityFilter === "All" ||
        (visibilityFilter === "Visible" && review.visible) ||
        (visibilityFilter === "Hidden" && !review.visible);

      return matchesSearch && matchesRating && matchesVisibility;
    });
  }, [reviews, search, ratingFilter, visibilityFilter]);

  const averageRating =
    reviews.length > 0
      ? reviews.reduce((sum, review) => sum + review.rating, 0) /
        reviews.length
      : 0;

  const visibleCount = reviews.filter((review) => review.visible).length;
  const hiddenCount = reviews.length - visibleCount;

  const toggleVisibility = (id: number) => {
    setReviews((current) =>
      current.map((review) =>
        review.id === id ? { ...review, visible: !review.visible } : review,
      ),
    );
    setSelectedReview(null);
  };

  const deleteReview = (id: number) => {
    if (!confirm("Are you sure you want to delete this review?")) return;

    setReviews((current) =>
      current.filter((review) => review.id !== id),
    );
    setSelectedReview(null);
  };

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
            Review Management
          </h1>
          <p className="mt-2 text-sm text-slate-500">
            Monitor customer feedback and manage review visibility.
          </p>
        </div>

        {/* Stats */}
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <StatCard
            title="Total Reviews"
            value={reviews.length}
            icon={<MessageSquare size={20} />}
            color="bg-violet-50 text-violet-600"
          />
          <StatCard
            title="Average Rating"
            value={`${averageRating.toFixed(1)} / 5`}
            icon={<Star size={20} />}
            color="bg-amber-50 text-amber-600"
          />
          <StatCard
            title="Visible Reviews"
            value={visibleCount}
            icon={<Eye size={20} />}
            color="bg-emerald-50 text-emerald-600"
          />
          <StatCard
            title="Hidden Reviews"
            value={hiddenCount}
            icon={<EyeOff size={20} />}
            color="bg-rose-50 text-rose-600"
          />
        </div>

        {/* Review Table */}
        <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
          <div className="flex flex-col gap-4 border-b border-slate-100 p-5 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <h2 className="text-lg font-semibold text-slate-900">
                Customer Reviews
              </h2>
              <p className="mt-1 text-sm text-slate-500">
                Search, filter and moderate submitted reviews.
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
                  placeholder="Search reviews..."
                  className="h-11 w-full rounded-xl border border-slate-200 bg-slate-50 pl-10 pr-4 text-sm outline-none focus:border-violet-400 sm:w-56"
                />
              </div>

              <select
                value={ratingFilter}
                onChange={(e) => setRatingFilter(e.target.value)}
                className="h-11 rounded-xl border border-slate-200 bg-slate-50 px-3 text-sm outline-none focus:border-violet-400"
              >
                <option value="All">All Ratings</option>
                <option value="5">5 Stars</option>
                <option value="4">4 Stars</option>
                <option value="3">3 Stars</option>
                <option value="2">2 Stars</option>
                <option value="1">1 Star</option>
              </select>

              <select
                value={visibilityFilter}
                onChange={(e) => setVisibilityFilter(e.target.value)}
                className="h-11 rounded-xl border border-slate-200 bg-slate-50 px-3 text-sm outline-none focus:border-violet-400"
              >
                <option value="All">All Reviews</option>
                <option value="Visible">Visible</option>
                <option value="Hidden">Hidden</option>
              </select>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[900px] text-left text-sm">
              <thead className="bg-slate-50 text-xs uppercase tracking-wider text-slate-500">
                <tr>
                  <th className="px-6 py-4 font-semibold">Customer</th>
                  <th className="px-6 py-4 font-semibold">Product</th>
                  <th className="px-6 py-4 font-semibold">Rating</th>
                  <th className="px-6 py-4 font-semibold">Review</th>
                  <th className="px-6 py-4 font-semibold">Date</th>
                  <th className="px-6 py-4 font-semibold">Visibility</th>
                  <th className="px-6 py-4 text-right font-semibold">Action</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-slate-100">
                {filteredReviews.map((review) => (
                  <tr key={review.id} className="hover:bg-slate-50/80">
                    <td className="px-6 py-4">
                      <p className="font-semibold text-slate-800">
                        {review.customer}
                      </p>
                      <p className="mt-1 text-xs text-slate-500">
                        {review.email}
                      </p>
                    </td>

                    <td className="px-6 py-4">
                      <p className="font-medium text-slate-800">
                        {review.product}
                      </p>
                      <p className="mt-1 text-xs text-slate-500">
                        by {review.seller}
                      </p>
                    </td>

                    <td className="px-6 py-4">
                      <div className="flex items-center gap-1 font-semibold text-amber-600">
                        <Star size={15} fill="currentColor" />
                        {review.rating}.0
                      </div>
                    </td>

                    <td className="max-w-xs px-6 py-4 text-slate-600">
                      <p className="line-clamp-2">{review.comment}</p>
                    </td>

                    <td className="px-6 py-4 text-slate-500">
                      {review.date}
                    </td>

                    <td className="px-6 py-4">
                      <span
                        className={`rounded-full px-3 py-1 text-xs font-semibold ${
                          review.visible
                            ? "bg-emerald-50 text-emerald-700"
                            : "bg-slate-100 text-slate-600"
                        }`}
                      >
                        {review.visible ? "Visible" : "Hidden"}
                      </span>
                    </td>

                    <td className="px-6 py-4">
                      <div className="flex justify-end gap-2">
                        <button
                          onClick={() => setSelectedReview(review)}
                          title="View review"
                          className="rounded-lg border border-slate-200 p-2 text-slate-500 hover:bg-violet-50 hover:text-violet-600"
                        >
                          <Eye size={16} />
                        </button>
                        <button
                          onClick={() => toggleVisibility(review.id)}
                          title={review.visible ? "Hide review" : "Restore review"}
                          className="rounded-lg border border-slate-200 p-2 text-slate-500 hover:bg-slate-100"
                        >
                          {review.visible ? (
                            <EyeOff size={16} />
                          ) : (
                            <CheckCircle2 size={16} />
                          )}
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}

                {filteredReviews.length === 0 && (
                  <tr>
                    <td
                      colSpan={7}
                      className="px-6 py-16 text-center text-slate-500"
                    >
                      No reviews found.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          <div className="border-t border-slate-100 px-6 py-4 text-sm text-slate-500">
            Showing {filteredReviews.length} of {reviews.length} reviews
          </div>
        </section>
      </div>

      {/* Review Details Modal */}
      {selectedReview && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 p-4">
          <div className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-2xl">
            <div className="mb-5 flex items-center justify-between">
              <div>
                <h2 className="text-xl font-bold text-slate-900">
                  Review Details
                </h2>
                <p className="mt-1 text-sm text-slate-500">
                  Customer feedback information
                </p>
              </div>

              <button
                onClick={() => setSelectedReview(null)}
                className="rounded-lg p-2 text-slate-400 hover:bg-slate-100"
              >
                <X size={20} />
              </button>
            </div>

            <div className="space-y-4 rounded-xl bg-slate-50 p-4 text-sm">
              <Detail label="Customer" value={selectedReview.customer} />
              <Detail label="Email" value={selectedReview.email} />
              <Detail label="Product" value={selectedReview.product} />
              <Detail label="Seller" value={selectedReview.seller} />
              <Detail label="Date" value={selectedReview.date} />

              <div>
                <p className="text-slate-500">Rating</p>
                <div className="mt-1 flex items-center gap-1 text-amber-500">
                  {Array.from({ length: 5 }).map((_, index) => (
                    <Star
                      key={index}
                      size={17}
                      fill={
                        index < selectedReview.rating
                          ? "currentColor"
                          : "none"
                      }
                    />
                  ))}
                  <span className="ml-1 font-semibold">
                    {selectedReview.rating}/5
                  </span>
                </div>
              </div>

              <div>
                <p className="text-slate-500">Comment</p>
                <p className="mt-2 leading-6 text-slate-800">
                  {selectedReview.comment}
                </p>
              </div>
            </div>

            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <button
                onClick={() => toggleVisibility(selectedReview.id)}
                className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-violet-600 px-4 py-3 text-sm font-semibold text-white hover:bg-violet-700"
              >
                {selectedReview.visible ? (
                  <>
                    <EyeOff size={17} />
                    Hide Review
                  </>
                ) : (
                  <>
                    <Eye size={17} />
                    Restore Review
                  </>
                )}
              </button>

              <button
                onClick={() => deleteReview(selectedReview.id)}
                className="flex flex-1 items-center justify-center gap-2 rounded-xl border border-rose-200 px-4 py-3 text-sm font-semibold text-rose-600 hover:bg-rose-50"
              >
                <Trash2 size={17} />
                Delete Review
              </button>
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
      <p className="mt-4 text-3xl font-bold text-slate-900">{value}</p>
    </div>
  );
}

function Detail({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex flex-col gap-1">
      <span className="text-slate-500">{label}</span>
      <span className="font-medium text-slate-800">{value}</span>
    </div>
  );
}
