
"use client";

import { Suspense, useEffect, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import {
  Search,
  SlidersHorizontal,
  ArrowUpDown,
  PackageOpen,
  Loader2,
} from "lucide-react";

import Navbar from "@/components/layout/navbar";
import Footer from "@/components/layout/footer";
import ProductCard from "@/components/products/product-card";
import { Input } from "@/components/ui/input";
import {
  productService,
  type Product,
} from "@/services/product.service";
import { categoryService, type Category } from "@/services/category.service";
import { getApiErrorMessage } from "@/lib/api";

const ALL_CATEGORIES = "all";

const gradients = [
  "bg-gradient-to-br from-violet-500 to-indigo-700",
  "bg-gradient-to-br from-pink-500 to-rose-700",
  "bg-gradient-to-br from-cyan-500 to-blue-700",
  "bg-gradient-to-br from-emerald-500 to-teal-700",
  "bg-gradient-to-br from-orange-500 to-amber-700",
  "bg-gradient-to-br from-slate-600 to-gray-900",
];

type DisplayProduct = Product & {
  categoryId:
    | string
    | { _id?: string; name?: string; slug?: string };
  sellerId:
    | string
    | { _id?: string; name?: string; storeName?: string };
};

export default function ProductsPage() {
  return (
    <Suspense
      fallback={
        <>
          <Navbar />
          <main className="flex min-h-[70vh] items-center justify-center bg-gray-50">
            <div className="text-center">
              <Loader2 className="mx-auto h-9 w-9 animate-spin text-violet-600" />
              <p className="mt-4 text-sm text-gray-500">
                Loading products...
              </p>
            </div>
          </main>
          <Footer />
        </>
      }
    >
      <ProductsContent />
    </Suspense>
  );
}

function ProductsContent() {
  const searchParams = useSearchParams();
  const categoryParam = searchParams.get("category");

  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [categoriesLoading, setCategoriesLoading] = useState(true);

  const [search, setSearch] = useState("");
  // The sidebar keeps its own selection, seeded from ?category=<slug>
  // (links from the categories / home pages always pass a slug).
  const [category, setCategory] = useState(categoryParam || ALL_CATEGORIES);
  const [sort, setSort] = useState("newest");
  const [maxPrice, setMaxPrice] = useState("100");

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Load the active categories used by the sidebar filter
  useEffect(() => {
    let active = true;

    const loadCategories = async () => {
      try {
        const response = await categoryService.getActiveCategories();
        if (active) setCategories(response.data);
      } catch {
        // The product list still works without the category sidebar.
      } finally {
        if (active) setCategoriesLoading(false);
      }
    };

    void loadCategories();

    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    let active = true;

    const timer = setTimeout(async () => {
      try {
        setLoading(true);
        setError("");

        const response = await productService.getApprovedProducts({
          search: search.trim() || undefined,
          maxPrice: Number(maxPrice),
          sort:
            sort === "low-high"
              ? "price-low"
              : sort === "high-low"
                ? "price-high"
                : "newest",
          page: 1,
          limit: 50,
        });

        if (active) {
          setProducts(response.data);
        }
      } catch (err) {
        if (active) {
          setError(getApiErrorMessage(err, "Failed to load products."));
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }, 350);

    return () => {
      active = false;
      clearTimeout(timer);
    };
  }, [search, maxPrice, sort]);

  const filteredProducts = useMemo(() => {
    const result = products.filter((product) => {
      const item = product as DisplayProduct;

      if (category === ALL_CATEGORIES) return true;

      const productCategory =
        typeof item.categoryId === "object" ? item.categoryId : null;

      return (
        productCategory?.slug === category ||
        productCategory?.name === category
      );
    });

    if (sort === "rating") {
      result.sort(
        (a, b) =>
          (b.averageRating ?? 0) - (a.averageRating ?? 0)
      );
    }

    return result;
  }, [products, category, sort]);

  const resetFilters = () => {
    setSearch("");
    setCategory(ALL_CATEGORIES);
    setSort("newest");
    setMaxPrice("100");
  };

  const sidebarCategories = useMemo(
    () => [
      { _id: "all", name: "All Categories", slug: ALL_CATEGORIES },
      ...categories.map((item) => ({
        _id: item._id,
        name: item.name,
        slug: item.slug,
      })),
    ],
    [categories]
  );

  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-gray-50">
        <section className="border-b bg-white">
          <div className="mx-auto max-w-7xl px-5 py-14 lg:px-8">
            <div className="max-w-2xl">
              <span className="text-sm font-semibold uppercase tracking-widest text-violet-600">
                Explore Marketplace
              </span>

              <h1 className="mt-3 text-4xl font-bold tracking-tight text-gray-950 md:text-5xl">
                Discover Digital Products
              </h1>

              <p className="mt-4 text-base leading-7 text-gray-500">
                Explore premium digital resources, creative assets and
                tools to bring your ideas to life.
              </p>
            </div>

            <div className="mt-8 flex max-w-2xl items-center gap-3 rounded-2xl border border-gray-200 bg-white p-2 shadow-sm focus-within:border-violet-400">
              <Search className="ml-3 shrink-0 text-gray-400" size={20} />

              <Input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search digital products..."
                className="border-0 shadow-none focus-visible:ring-0"
              />

              <button
                type="button"
                onClick={() => setSearch((value) => value.trim())}
                className="rounded-xl bg-violet-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-violet-700"
              >
                Search
              </button>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-5 py-12 lg:px-8">
          <div className="flex flex-col gap-8 lg:flex-row">
            <aside className="h-fit rounded-2xl border border-gray-200 bg-white p-6 lg:w-64 lg:shrink-0">
              <div className="flex items-center gap-2">
                <SlidersHorizontal size={19} className="text-violet-600" />
                <h2 className="font-semibold text-gray-900">Filters</h2>
              </div>

              <div className="mt-7">
                <h3 className="mb-4 text-sm font-semibold text-gray-800">
                  Categories
                </h3>

                <div className="space-y-3">
                  {categoriesLoading ? (
                    <div className="space-y-3">
                      {Array.from({ length: 4 }).map((_, index) => (
                        <div
                          key={index}
                          className="h-8 animate-pulse rounded-lg bg-gray-100"
                        />
                      ))}
                    </div>
                  ) : (
                    sidebarCategories.map((item) => (
                      <button
                        key={item.slug}
                        type="button"
                        onClick={() => setCategory(item.slug)}
                        className={`block w-full rounded-lg px-3 py-2 text-left text-sm transition ${
                          category === item.slug
                            ? "bg-violet-50 font-semibold text-violet-700"
                            : "text-gray-600 hover:bg-gray-50"
                        }`}
                      >
                        {item.name}
                      </button>
                    ))
                  )}
                </div>
              </div>

              <div className="mt-8 border-t border-gray-100 pt-6">
                <h3 className="mb-4 text-sm font-semibold text-gray-800">
                  Maximum Price
                </h3>

                <p className="mb-3 text-sm text-gray-500">
                  Up to ${maxPrice}
                </p>

                <input
                  type="range"
                  min="10"
                  max="100"
                  step="5"
                  value={maxPrice}
                  onChange={(e) => setMaxPrice(e.target.value)}
                  className="w-full accent-violet-600"
                />

                <div className="mt-2 flex justify-between text-xs text-gray-400">
                  <span>$10</span>
                  <span>$100</span>
                </div>
              </div>

              <button
                type="button"
                onClick={resetFilters}
                className="mt-7 w-full rounded-xl border border-gray-200 py-2.5 text-sm font-semibold text-gray-600 transition hover:border-violet-300 hover:text-violet-600"
              >
                Reset Filters
              </button>
            </aside>

            <div className="min-w-0 flex-1">
              <div className="mb-7 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                <div>
                  <h2 className="text-xl font-bold text-gray-900">
                    All Products
                  </h2>

                  <p className="mt-1 text-sm text-gray-500">
                    Showing {filteredProducts.length} products
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <ArrowUpDown size={17} className="text-gray-500" />

                  <select
                    value={sort}
                    onChange={(e) => setSort(e.target.value)}
                    className="rounded-xl border border-gray-200 bg-white px-4 py-2.5 text-sm text-gray-700 outline-none focus:border-violet-400"
                  >
                    <option value="newest">Newest First</option>
                    <option value="low-high">Price: Low to High</option>
                    <option value="high-low">Price: High to Low</option>
                    <option value="rating">Top Rated</option>
                  </select>
                </div>
              </div>

              {loading ? (
                <div className="flex min-h-80 flex-col items-center justify-center rounded-2xl border border-gray-200 bg-white">
                  <Loader2 className="h-9 w-9 animate-spin text-violet-600" />
                  <p className="mt-4 text-sm text-gray-500">
                    Loading products...
                  </p>
                </div>
              ) : error ? (
                <div className="flex min-h-80 flex-col items-center justify-center rounded-2xl border border-red-100 bg-white px-5 text-center">
                  <PackageOpen size={42} className="text-red-300" />
                  <h3 className="mt-4 text-lg font-semibold text-gray-900">
                    Unable to load products
                  </h3>
                  <p className="mt-2 text-sm text-red-500">{error}</p>
                  <button
                    type="button"
                    onClick={() => setSearch((value) => `${value}`)}
                    className="mt-5 rounded-xl bg-violet-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-violet-700"
                  >
                    Try Again
                  </button>
                </div>
              ) : filteredProducts.length > 0 ? (
                <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
                  {filteredProducts.map((product, index) => {
                    const item = product as DisplayProduct;

                    const categoryName =
                      typeof item.categoryId === "object"
                        ? item.categoryId?.name
                        : "Digital Product";

                    const sellerName =
                      typeof item.sellerId === "object"
                        ? item.sellerId?.storeName ||
                          item.sellerId?.name
                        : "Independent Seller";

                    const hasDiscount =
                      typeof product.discountPrice === "number" &&
                      product.discountPrice < product.price;

                    return (
                      <ProductCard
                        key={product._id}
                        id={product._id}
                        title={product.title}
                        description={product.description}
                        category={categoryName || "Digital Product"}
                        price={
                          hasDiscount
                            ? product.discountPrice!
                            : product.price
                        }
                        oldPrice={
                          hasDiscount ? product.price : undefined
                        }
                        rating={product.averageRating ?? 0}
                        reviews={product.totalReviews ?? 0}
                        seller={sellerName || "Independent Seller"}
                        gradient={gradients[index % gradients.length]}
                      />
                    );
                  })}
                </div>
              ) : (
                <div className="flex min-h-80 flex-col items-center justify-center rounded-2xl border border-dashed border-gray-300 bg-white px-5 text-center">
                  <PackageOpen size={42} className="text-gray-300" />

                  <h3 className="mt-4 text-lg font-semibold text-gray-900">
                    No products found
                  </h3>

                  <p className="mt-2 text-sm text-gray-500">
                    Try changing your search or filters.
                  </p>

                  <button
                    type="button"
                    onClick={resetFilters}
                    className="mt-5 text-sm font-semibold text-violet-600 hover:text-violet-700"
                  >
                    Clear Filters
                  </button>
                </div>
              )}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
