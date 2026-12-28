
"use client";

import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import {
  ArrowRight,
  Search,
  LayoutDashboard,
  FileText,
  Image,
  Type,
  Code2,
  BookOpen,
  Puzzle,
  Palette,
  Sparkles,
  Loader2,
  FolderOpen,
} from "lucide-react";

import { categoryService, type Category } from "@/services/category.service";
import { getApiErrorMessage } from "@/lib/api";

const iconCycle = [
  LayoutDashboard,
  FileText,
  Image,
  Type,
  Code2,
  BookOpen,
  Puzzle,
  Palette,
];

const colorCycle = [
  "bg-violet-100 text-violet-600",
  "bg-blue-100 text-blue-600",
  "bg-pink-100 text-pink-600",
  "bg-amber-100 text-amber-600",
  "bg-emerald-100 text-emerald-600",
  "bg-orange-100 text-orange-600",
  "bg-indigo-100 text-indigo-600",
  "bg-rose-100 text-rose-600",
];

export default function CategoriesPage() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");

  // Used by the "Try Again" button (an event handler). The initial load
  // lives in the effect below so no setState runs synchronously from it.
  const fetchCategories = useCallback(async () => {
    try {
      setLoading(true);
      setError("");

      const response = await categoryService.getActiveCategories();
      setCategories(response.data);
      setError("");
    } catch (err) {
      setError(getApiErrorMessage(err, "Failed to load categories."));
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    let active = true;

    const load = async () => {
      try {
        const response = await categoryService.getActiveCategories();
        if (active) {
          setCategories(response.data);
          setError("");
        }
      } catch (err) {
        if (active) {
          setError(getApiErrorMessage(err, "Failed to load categories."));
        }
      } finally {
        if (active) setLoading(false);
      }
    };

    void load();

    return () => {
      active = false;
    };
  }, []);

  const filteredCategories = categories.filter((category) =>
    `${category.name} ${category.description ?? ""}`
      .toLowerCase()
      .includes(search.trim().toLowerCase())
  );

  return (
    <main className="min-h-screen bg-slate-50">
      {/* Header */}
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-5">
          <Link href="/" className="flex items-center gap-2 text-xl font-bold text-slate-900">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-violet-600 text-white">
              <Sparkles size={21} />
            </span>
            PixelMart
          </Link>

          <Link
            href="/products"
            className="text-sm font-semibold text-slate-600 transition hover:text-violet-600"
          >
            Explore Products
          </Link>
        </div>
      </header>

      {/* Hero */}
      <section className="bg-white px-5 pb-14 pt-16">
        <div className="mx-auto max-w-7xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full bg-violet-50 px-4 py-2 text-sm font-semibold text-violet-700">
            <Sparkles size={15} />
            Discover Digital Products
          </span>

          <h1 className="mt-6 text-4xl font-bold tracking-tight text-slate-900 md:text-5xl">
            Explore Our <span className="text-violet-600">Categories</span>
          </h1>

          <p className="mx-auto mt-5 max-w-2xl leading-7 text-slate-500">
            Find the perfect digital resources for your next creative project,
            business or development journey.
          </p>

          <div className="mx-auto mt-9 flex h-14 max-w-xl items-center gap-3 rounded-2xl border border-slate-200 bg-white px-5 shadow-sm focus-within:border-violet-400 focus-within:ring-4 focus-within:ring-violet-500/10">
            <Search size={20} className="shrink-0 text-slate-400" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search categories..."
              className="h-full w-full bg-transparent text-sm outline-none placeholder:text-slate-400"
            />
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="mx-auto max-w-7xl px-5 py-16">
        <div className="mb-9 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-sm font-semibold text-violet-600">
              BROWSE COLLECTIONS
            </p>
            <h2 className="mt-2 text-2xl font-bold text-slate-900 md:text-3xl">
              Find Your Category
            </h2>
          </div>

          {!loading && !error && (
            <p className="text-sm text-slate-500">
              {filteredCategories.length} categories found
            </p>
          )}
        </div>

        {error && (
          <div className="rounded-2xl border border-red-100 bg-white px-5 py-12 text-center">
            <FolderOpen size={34} className="mx-auto text-red-300" />
            <h3 className="mt-4 text-lg font-bold text-slate-800">
              Unable to load categories
            </h3>
            <p className="mt-2 text-sm text-red-500">{error}</p>
            <button
              type="button"
              onClick={() => void fetchCategories()}
              className="mt-5 rounded-xl bg-violet-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-violet-700"
            >
              Try Again
            </button>
          </div>
        )}

        {loading && (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {Array.from({ length: 8 }).map((_, index) => (
              <div
                key={index}
                className="animate-pulse rounded-2xl border border-slate-200 bg-white p-6"
              >
                <div className="h-14 w-14 rounded-2xl bg-slate-100" />
                <div className="mt-6 h-5 w-2/3 rounded bg-slate-100" />
                <div className="mt-3 h-4 w-full rounded bg-slate-100" />
                <div className="mt-2 h-4 w-4/5 rounded bg-slate-100" />
              </div>
            ))}
          </div>
        )}

        {!loading && !error && filteredCategories.length > 0 && (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {filteredCategories.map((category, index) => {
              const Icon = iconCycle[index % iconCycle.length];
              const color = colorCycle[index % colorCycle.length];

              return (
                <article
                  key={category._id}
                  className="group flex flex-col rounded-2xl border border-slate-200 bg-white p-6 transition duration-300 hover:-translate-y-1 hover:border-violet-200 hover:shadow-xl hover:shadow-violet-100/60"
                >
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl">
                    {category.image ? (
                      <img
                        src={category.image}
                        alt={category.name}
                        className="h-14 w-14 rounded-2xl object-cover"
                      />
                    ) : (
                      <span className={`flex h-14 w-14 items-center justify-center rounded-2xl ${color}`}>
                        <Icon size={27} />
                      </span>
                    )}
                  </div>

                  <h3 className="mt-6 text-lg font-bold text-slate-900">
                    {category.name}
                  </h3>

                  <p className="mt-3 flex-1 text-sm leading-6 text-slate-500">
                    {category.description?.trim() ||
                      "Browse products in this category."}
                  </p>

                  <Link
                    href={`/products?category=${encodeURIComponent(category.slug)}`}
                    className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-violet-600 transition group-hover:gap-3"
                  >
                    Explore Products
                    <ArrowRight size={16} />
                  </Link>
                </article>
              );
            })}
          </div>
        )}

        {!loading && !error && filteredCategories.length === 0 && (
          <div className="rounded-2xl border border-dashed border-slate-300 bg-white py-16 text-center">
            <Search size={32} className="mx-auto text-slate-400" />
            <h3 className="mt-4 text-lg font-bold text-slate-800">
              No categories found
            </h3>
            <p className="mt-2 text-sm text-slate-500">
              {categories.length === 0
                ? "Categories will appear here once they are added."
                : "Try searching with another keyword."}
            </p>
          </div>
        )}
      </section>

      {/* CTA */}
      <section className="mx-5 mb-16 rounded-3xl bg-gradient-to-r from-violet-700 to-indigo-700 px-6 py-14 text-center text-white md:mx-auto md:max-w-7xl">
        <h2 className="text-3xl font-bold">
          Have Something Creative to Sell?
        </h2>
        <p className="mx-auto mt-4 max-w-xl leading-7 text-indigo-100">
          Start your own digital store and share your creativity with the world.
        </p>
        <Link
          href="/become-seller"
          className="mt-7 inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3 font-semibold text-violet-700 transition hover:bg-indigo-50"
        >
          Become a Seller
          <ArrowRight size={17} />
        </Link>
      </section>

      {/* Loading indicator keeps layout stable while fetching */}
      {loading && (
        <div className="sr-only" aria-live="polite">
          <Loader2 className="animate-spin" /> Loading categories
        </div>
      )}
    </main>
  );
}
