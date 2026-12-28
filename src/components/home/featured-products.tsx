
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Star,
  Heart,
  ShoppingBag,
  Loader2,
  PackageOpen,
  RotateCw,
} from "lucide-react";

import {
  productService,
  type Product,
  type ProductCategory,
  type ProductSeller,
} from "@/services/product.service";
import ProductThumbnail from "@/components/products/product-thumbnail";

const gradients = [
  "bg-gradient-to-br from-violet-500 via-indigo-500 to-blue-600",
  "bg-gradient-to-br from-orange-400 via-pink-500 to-rose-600",
  "bg-gradient-to-br from-emerald-400 via-teal-500 to-cyan-600",
  "bg-gradient-to-br from-blue-500 via-indigo-600 to-violet-700",
];

const labels = ["Bestseller", "Popular", "Trending", "New"];

type DisplayProduct = Product & {
  categoryId: string | ProductCategory;
  sellerId: string | ProductSeller;
};

const FeaturedProducts = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [retry, setRetry] = useState(0);

  useEffect(() => {
    let active = true;

    const load = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await productService.getApprovedProducts({
          sort: "newest",
          page: 1,
          limit: 4,
        });

        if (active) {
          setProducts(response.data);
        }
      } catch (err) {
        if (active) {
          setError(
            err instanceof Error
              ? err.message
              : "Failed to load featured products."
          );
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    };

    void load();

    return () => {
      active = false;
    };
  }, [retry]);

  return (
    <section className="bg-white py-24">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">

        {/* Heading */}
        <div className="mb-12 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <div>
            <span className="text-sm font-semibold uppercase tracking-[0.2em] text-violet-600">
              Handpicked For You
            </span>

            <h2 className="mt-3 text-3xl font-bold tracking-tight text-gray-950 md:text-4xl">
              Featured Products
            </h2>

            <p className="mt-3 max-w-lg text-gray-500">
              Explore high-quality digital products selected for your next project.
            </p>
          </div>

          <Link
            href="/products"
            className="inline-flex items-center gap-2 text-sm font-semibold text-violet-600 transition hover:gap-3"
          >
            Explore all products
            <ArrowRight size={18} />
          </Link>
        </div>

        {/* Product Grid */}
        {loading ? (
          <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-4">
            {Array.from({ length: 4 }).map((_, index) => (
              <div
                key={index}
                className="overflow-hidden rounded-2xl border border-gray-200 bg-white"
              >
                <div className="aspect-[4/3] w-full animate-pulse bg-gray-100" />
                <div className="space-y-3 p-5">
                  <div className="h-3 w-20 animate-pulse rounded bg-gray-100" />
                  <div className="h-4 w-3/4 animate-pulse rounded bg-gray-100" />
                  <div className="h-3 w-1/2 animate-pulse rounded bg-gray-100" />
                  <div className="h-6 w-24 animate-pulse rounded bg-gray-100" />
                </div>
              </div>
            ))}
          </div>
        ) : error ? (
          <div className="flex min-h-64 flex-col items-center justify-center rounded-2xl border border-red-100 bg-gray-50 px-5 text-center">
            <PackageOpen size={40} className="text-red-300" />
            <h3 className="mt-4 text-lg font-semibold text-gray-900">
              Unable to load featured products
            </h3>
            <p className="mt-2 text-sm text-red-500">{error}</p>
            <button
              type="button"
              onClick={() => setRetry((value) => value + 1)}
              className="mt-5 inline-flex items-center gap-2 rounded-xl bg-violet-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-violet-700"
            >
              <RotateCw size={15} />
              Try Again
            </button>
          </div>
        ) : products.length === 0 ? (
          <div className="flex min-h-64 flex-col items-center justify-center rounded-2xl border border-dashed border-gray-300 bg-gray-50 px-5 text-center">
            <PackageOpen size={40} className="text-gray-300" />
            <h3 className="mt-4 text-lg font-semibold text-gray-900">
              No products yet
            </h3>
            <p className="mt-2 text-sm text-gray-500">
              Check back soon — new digital products are added daily.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-4">
            {products.map((product, index) => {
              const item = product as DisplayProduct;

              const categoryName =
                typeof item.categoryId === "object"
                  ? item.categoryId?.name
                  : "Digital Product";

              const sellerName =
                typeof item.sellerId === "object"
                  ? item.sellerId?.storeName || item.sellerId?.name
                  : "Independent Seller";

              const hasDiscount =
                typeof product.discountPrice === "number" &&
                product.discountPrice < product.price;

              const price = hasDiscount ? product.discountPrice! : product.price;
              const oldPrice = hasDiscount ? product.price : undefined;

              return (
                <article
                  key={product._id}
                  className="group overflow-hidden rounded-2xl border border-gray-200 bg-white transition duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-gray-200/70"
                >
                  {/* Product Thumbnail */}
                  <div
                    className={`relative flex aspect-[4/3] items-center justify-center overflow-hidden ${
                      gradients[index % gradients.length]
                    }`}
                  >
                    <ProductThumbnail
                      src={product.thumbnail}
                      alt={product.title}
                      imgClassName="absolute inset-0 h-full w-full object-cover transition duration-300 group-hover:scale-105"
                      fallback={
                        <div className="relative text-center text-white">
                          <ShoppingBag
                            size={42}
                            className="mx-auto mb-3 opacity-90"
                          />
                          <p className="text-lg font-bold tracking-wide">
                            {categoryName}
                          </p>
                          <p className="mt-1 text-xs text-white/80">
                            Digital Product
                          </p>
                        </div>
                      }
                    />

                    <div className="absolute inset-0 bg-black/5 transition group-hover:bg-black/15" />

                    <span className="absolute left-4 top-4 rounded-full bg-white px-3 py-1 text-xs font-semibold text-violet-700 shadow-sm">
                      {labels[index % labels.length]}
                    </span>

                    <button
                      type="button"
                      aria-label={`Add ${product.title} to wishlist`}
                      className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full bg-white text-gray-600 transition hover:text-red-500"
                    >
                      <Heart size={17} />
                    </button>
                  </div>

                  {/* Product Details */}
                  <div className="p-5">
                    <p className="text-xs font-medium text-violet-600">
                      {categoryName}
                    </p>

                    <h3 className="mt-2 line-clamp-1 text-base font-bold text-gray-900">
                      {product.title}
                    </h3>

                    <p className="mt-2 text-sm text-gray-500">
                      By {sellerName || "Independent Seller"}
                    </p>

                    <div className="mt-4 flex items-center gap-2">
                      <Star size={15} className="fill-amber-400 text-amber-400" />

                      <span className="text-sm font-semibold text-gray-800">
                        {(product.averageRating ?? 0).toFixed(1)}
                      </span>

                      <span className="text-xs text-gray-400">
                        ({product.totalReviews ?? 0} reviews)
                      </span>
                    </div>

                    <div className="mt-5 flex items-center justify-between border-t border-gray-100 pt-4">
                      <div className="flex items-center gap-2">
                        <span className="text-xl font-bold text-gray-950">
                          ${price}
                        </span>

                        {oldPrice !== undefined && (
                          <span className="text-sm text-gray-400 line-through">
                            ${oldPrice}
                          </span>
                        )}
                      </div>

                      <Link
                        href={`/products/${product._id}`}
                        className="flex h-9 w-9 items-center justify-center rounded-full bg-violet-50 text-violet-600 transition hover:bg-violet-600 hover:text-white"
                        aria-label={`View ${product.title}`}
                      >
                        <ArrowRight size={17} />
                      </Link>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
};

export default FeaturedProducts;
