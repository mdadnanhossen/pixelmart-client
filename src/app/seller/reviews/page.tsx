"use client";

import Link from "next/link";
import { useState } from "react";
import {
  ArrowLeft,
  Star,
  MessageSquare,
  TrendingUp,
  ThumbsUp,
  Search,
  Filter,
} from "lucide-react";

const reviews = [
  {
    id: 1,
    name: "Alex Morgan",
    product: "Modern Dashboard UI Kit",
    rating: 5,
    date: "Dec 18, 2026",
    comment:
      "Excellent UI kit! The design is clean, modern and very easy to customize. Highly recommended.",
  },
  {
    id: 2,
    name: "Sarah Johnson",
    product: "Creative Agency Website",
    rating: 4,
    date: "Dec 16, 2026",
    comment:
      "Great template with a professional layout. Documentation could be a little better.",
  },
  {
    id: 3,
    name: "Daniel Smith",
    product: "Premium Icon Collection",
    rating: 5,
    date: "Dec 14, 2026",
    comment:
      "Beautiful icons and excellent quality. Exactly what I needed for my project.",
  },
  {
    id: 4,
    name: "Emily Brown",
    product: "Developer Portfolio Kit",
    rating: 3,
    date: "Dec 12, 2026",
    comment:
      "Good overall design, but I expected more customization options.",
  },
  {
    id: 5,
    name: "Michael Wilson",
    product: "Modern Dashboard UI Kit",
    rating: 5,
    date: "Dec 10, 2026",
    comment:
      "Amazing product and smooth experience. Worth every penny!",
  },
];

export default function SellerReviewsPage() {
  const [search, setSearch] = useState("");
  const [ratingFilter, setRatingFilter] = useState("all");

  const filteredReviews = reviews.filter((review) => {
    const matchesSearch =
      review.name.toLowerCase().includes(search.toLowerCase()) ||
      review.product.toLowerCase().includes(search.toLowerCase()) ||
      review.comment.toLowerCase().includes(search.toLowerCase());

    const matchesRating =
      ratingFilter === "all" ||
      review.rating === Number(ratingFilter);

    return matchesSearch && matchesRating;
  });

  const averageRating =
    reviews.reduce((sum, review) => sum + review.rating, 0) /
    reviews.length;

  const renderStars = (rating: number) => (
    <div className="flex items-center gap-1">
      {Array.from({ length: 5 }).map((_, index) => (
        <Star
          key={index}
          size={15}
          className={
            index < rating
              ? "fill-amber-400 text-amber-400"
              : "text-gray-300"
          }
        />
      ))}
    </div>
  );

  return (
    <main className="min-h-screen bg-slate-50">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <Link
          href="/seller"
          className="mb-6 inline-flex items-center gap-2 text-sm font-medium text-gray-500 transition hover:text-violet-600"
        >
          <ArrowLeft size={16} />
          Back to Dashboard
        </Link>

        {/* Header */}
        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <h1 className="text-3xl font-bold tracking-tight text-gray-900">
              Customer Reviews
            </h1>
            <p className="mt-2 text-sm text-gray-500">
              Manage and understand your customer feedback.
            </p>
          </div>

          <div className="flex items-center gap-2 rounded-xl border border-violet-100 bg-white px-4 py-3">
            <Star size={20} className="fill-amber-400 text-amber-400" />
            <span className="text-xl font-bold text-gray-900">
              {averageRating.toFixed(1)}
            </span>
            <span className="text-sm text-gray-500">
              Average Rating
            </span>
          </div>
        </div>

        {/* Statistics */}
        <div className="mb-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            {
              label: "Total Reviews",
              value: reviews.length,
              icon: MessageSquare,
              color: "bg-violet-100 text-violet-600",
            },
            {
              label: "5 Star Reviews",
              value: reviews.filter((r) => r.rating === 5).length,
              icon: Star,
              color: "bg-amber-100 text-amber-600",
            },
            {
              label: "Positive Reviews",
              value: `${Math.round(
                (reviews.filter((r) => r.rating >= 4).length /
                  reviews.length) *
                  100
              )}%`,
              icon: ThumbsUp,
              color: "bg-emerald-100 text-emerald-600",
            },
            {
              label: "Customer Satisfaction",
              value: "Excellent",
              icon: TrendingUp,
              color: "bg-blue-100 text-blue-600",
            },
          ].map((stat) => {
            const Icon = stat.icon;

            return (
              <div
                key={stat.label}
                className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm"
              >
                <div
                  className={`mb-4 flex h-11 w-11 items-center justify-center rounded-xl ${stat.color}`}
                >
                  <Icon size={21} />
                </div>
                <p className="text-sm text-gray-500">{stat.label}</p>
                <h2 className="mt-1 text-2xl font-bold text-gray-900">
                  {stat.value}
                </h2>
              </div>
            );
          })}
        </div>

        {/* Reviews */}
        <section className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm sm:p-7">
          <div className="mb-6">
            <h2 className="text-xl font-bold text-gray-900">
              All Reviews
            </h2>
            <p className="mt-1 text-sm text-gray-500">
              Feedback from customers who purchased your products.
            </p>
          </div>

          {/* Search and Filter */}
          <div className="mb-6 flex flex-col gap-3 sm:flex-row">
            <div className="relative flex-1">
              <Search
                size={18}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
              />
              <input
                type="text"
                placeholder="Search customer, product or review..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full rounded-xl border border-gray-200 py-3 pl-10 pr-4 text-sm outline-none transition focus:border-violet-500 focus:ring-2 focus:ring-violet-100"
              />
            </div>

            <div className="relative">
              <Filter
                size={16}
                className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
              />
              <select
                value={ratingFilter}
                onChange={(e) => setRatingFilter(e.target.value)}
                className="w-full appearance-none rounded-xl border border-gray-200 bg-white py-3 pl-9 pr-8 text-sm outline-none focus:border-violet-500 sm:w-44"
              >
                <option value="all">All Ratings</option>
                <option value="5">5 Stars</option>
                <option value="4">4 Stars</option>
                <option value="3">3 Stars</option>
                <option value="2">2 Stars</option>
                <option value="1">1 Star</option>
              </select>
            </div>
          </div>

          {/* Review List */}
          <div className="space-y-4">
            {filteredReviews.length > 0 ? (
              filteredReviews.map((review) => (
                <div
                  key={review.id}
                  className="rounded-xl border border-gray-100 p-5 transition hover:border-violet-200"
                >
                  <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
                    <div className="flex items-center gap-3">
                      <div className="flex h-11 w-11 items-center justify-center rounded-full bg-violet-100 font-bold text-violet-700">
                        {review.name.charAt(0)}
                      </div>

                      <div>
                        <h3 className="font-semibold text-gray-900">
                          {review.name}
                        </h3>
                        <p className="text-xs text-gray-500">
                          {review.product}
                        </p>
                      </div>
                    </div>

                    <div className="sm:text-right">
                      {renderStars(review.rating)}
                      <p className="mt-1 text-xs text-gray-400">
                        {review.date}
                      </p>
                    </div>
                  </div>

                  <p className="mt-4 text-sm leading-6 text-gray-600">
                    {review.comment}
                  </p>
                </div>
              ))
            ) : (
              <div className="py-12 text-center">
                <MessageSquare
                  size={35}
                  className="mx-auto mb-3 text-gray-300"
                />
                <h3 className="font-semibold text-gray-900">
                  No reviews found
                </h3>
                <p className="mt-1 text-sm text-gray-500">
                  Try another search or rating filter.
                </p>
              </div>
            )}
          </div>
        </section>
      </div>
    </main>
  );
}