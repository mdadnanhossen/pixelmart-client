"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import Navbar from "@/components/layout/navbar";
import Footer from "@/components/layout/footer";
import ProductThumbnail from "@/components/products/product-thumbnail";

import {
  ArrowLeft,
  ShoppingCart,
  Download,
  Star,
  ShieldCheck,
  CheckCircle2,
  Heart,
  Share2,
  UserRound,
  Loader2,
} from "lucide-react";

import { useCallback, useEffect, useState } from "react";
import apiRequest, { type ApiResponse } from "@/lib/api";
import { useAddToCart } from "@/hooks/use-add-to-cart";

interface ProductDetail {
  _id: string;
  sellerId: string | { _id?: string; name?: string };
  categoryId: { _id?: string; name?: string; slug?: string } | string;
  title: string;
  slug: string;
  description: string;
  price: number;
  discountPrice?: number;
  thumbnail: string;
  previewImages?: string[];
  tags: string[];
  features: string[];
  status: string;
  averageRating?: number;
  totalReviews?: number;
  createdAt?: string;
  store?: { name?: string; storeName?: string } | null;
}

export default function ProductDetailsPage() {
  const params = useParams<{ id: string }>();
  const [isFavorite, setIsFavorite] = useState(false);

  const [product, setProduct] = useState<ProductDetail | null>(null);
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);
  const [error, setError] = useState("");

  const { addingId, addToCart } = useAddToCart();

  const fetchProduct = useCallback(async () => {
    try {
      setLoading(true);
      setError("");
      setNotFound(false);

      const response = await apiRequest<ApiResponse<ProductDetail>>(
        `/api/v1/products/${params.id}`
      );

      setProduct(response.data);
    } catch (err) {
      if (err instanceof Error && "status" in err && err.status === 404) {
        setNotFound(true);
      } else {
        setError(
          err instanceof Error
            ? err.message
            : "Unable to load this product."
        );
      }
    } finally {
      setLoading(false);
    }
  }, [params.id]);

  useEffect(() => {
    void fetchProduct();
  }, [fetchProduct]);

  if (loading) {
    return (
      <>
        <Navbar />
        <main className="flex min-h-[60vh] flex-col items-center justify-center bg-gray-50 px-5 text-center">
          <Loader2
            size={34}
            className="animate-spin text-violet-600"
          />
          <p className="mt-4 text-sm text-gray-500">
            Loading product...
          </p>
        </main>
        <Footer />
      </>
    );
  }

  if (notFound || !product) {
    return (
      <>
        <Navbar />
        <main className="flex min-h-[60vh] flex-col items-center justify-center bg-gray-50 px-5 text-center">
          <h1 className="text-3xl font-bold text-gray-900">
            {error || "Product Not Found"}
          </h1>
          <p className="mt-3 text-gray-500">
            Sorry, this product does not exist or is no longer available.
          </p>
          <Link
            href="/products"
            className="mt-6 rounded-full bg-violet-600 px-6 py-3 text-sm font-semibold text-white hover:bg-violet-700"
          >
            Explore Products
          </Link>
        </main>
        <Footer />
      </>
    );
  }

  const categoryName =
    typeof product.categoryId === "object" && product.categoryId
      ? product.categoryId.name ?? "Digital Product"
      : "Digital Product";

  const sellerName =
    product.store?.storeName ||
    product.store?.name ||
    (typeof product.sellerId === "object" && product.sellerId
      ? product.sellerId.name
      : null) ||
    "PixelMart Seller";

  const rating =
    product.averageRating && product.averageRating > 0
      ? product.averageRating
      : null;

  const reviews = product.totalReviews ?? 0;

  const discount =
    product.discountPrice !== undefined &&
    product.discountPrice < product.price
      ? Math.round(
          ((product.price - product.discountPrice) / product.price) * 100
        )
      : 0;

  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-gray-50">
        <div className="mx-auto max-w-7xl px-5 py-8 lg:px-8">
          <Link
            href="/products"
            className="inline-flex items-center gap-2 text-sm font-medium text-gray-500 transition hover:text-violet-600"
          >
            <ArrowLeft size={17} />
            Back to Products
          </Link>

          {/* Product Details */}
          <div className="mt-8 grid gap-10 lg:grid-cols-2">
            {/* Preview */}
            <div>
              <div className="relative flex min-h-[380px] items-center justify-center overflow-hidden rounded-3xl bg-gradient-to-br from-violet-500 to-indigo-700 shadow-xl md:min-h-[500px]">
                <ProductThumbnail
                  src={product.thumbnail}
                  alt={product.title}
                  imgClassName="absolute inset-0 h-full w-full object-cover"
                  fallback={
                    <div className="relative text-center">
                      <div className="mx-auto flex h-32 w-32 items-center justify-center rounded-3xl border border-white/30 bg-white/20 text-6xl font-bold text-white shadow-2xl backdrop-blur-md">
                        {product.title.charAt(0)}
                      </div>
                      <h2 className="mt-6 text-2xl font-bold text-white">
                        {categoryName}
                      </h2>
                      <p className="mt-2 text-sm text-white/80">
                        Premium Digital Product
                      </p>
                    </div>
                  }
                />

                <div className="absolute inset-0 bg-black/5" />

                {discount > 0 && (
                  <span className="absolute left-6 top-6 rounded-full bg-white px-4 py-2 text-sm font-bold text-violet-700 shadow">
                    {discount}% OFF
                  </span>
                )}
              </div>

              <div className="mt-5 flex gap-3">
                <button
                  type="button"
                  onClick={() => setIsFavorite(!isFavorite)}
                  className={`flex flex-1 items-center justify-center gap-2 rounded-xl border bg-white py-3 text-sm font-semibold transition ${
                    isFavorite
                      ? "border-red-200 text-red-500"
                      : "border-gray-200 text-gray-700 hover:border-violet-300"
                  }`}
                >
                  <Heart
                    size={18}
                    className={isFavorite ? "fill-red-500" : ""}
                  />
                  {isFavorite ? "Added to Wishlist" : "Add to Wishlist"}
                </button>

                <button
                  type="button"
                  onClick={() => {
                    if (navigator.share) {
                      navigator.share({
                        title: product.title,
                        url: window.location.href,
                      });
                    } else {
                      navigator.clipboard.writeText(window.location.href);
                    }
                  }}
                  className="flex items-center justify-center gap-2 rounded-xl border border-gray-200 bg-white px-5 py-3 text-sm font-semibold text-gray-700 transition hover:border-violet-300"
                >
                  <Share2 size={18} />
                  Share
                </button>
              </div>
            </div>

            {/* Information */}
            <div>
              <span className="inline-block rounded-full bg-violet-50 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-violet-700">
                {categoryName}
              </span>

              <h1 className="mt-5 text-3xl font-bold leading-tight tracking-tight text-gray-950 md:text-4xl">
                {product.title}
              </h1>

              <p className="mt-5 leading-8 text-gray-500">
                {product.description}
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-5">
                <div className="flex items-center gap-2">
                  <Star
                    size={19}
                    className="fill-amber-400 text-amber-400"
                  />
                  <span className="font-bold text-gray-900">
                    {rating !== null ? rating.toFixed(1) : "New"}
                  </span>
                  <span className="text-sm text-gray-500">
                    ({reviews} {reviews === 1 ? "review" : "reviews"})
                  </span>
                </div>

                <div className="flex items-center gap-2 text-sm text-gray-500">
                  <UserRound size={17} />
                  {sellerName}
                </div>
              </div>

              {/* Price */}
              <div className="mt-8 rounded-2xl border border-gray-200 bg-white p-6">
                <div className="flex items-end gap-3">
                  <span className="text-4xl font-bold text-gray-950">
                    ${discount > 0 ? product.discountPrice : product.price}
                  </span>

                  {discount > 0 && (
                    <span className="mb-1 text-lg text-gray-400 line-through">
                      ${product.price}
                    </span>
                  )}
                </div>

                <p className="mt-2 text-sm text-gray-500">
                  One-time payment · Lifetime access
                </p>

                <div className="mt-6 grid gap-3 sm:grid-cols-2">
                  <button
                    type="button"
                    onClick={() => void addToCart(product._id, product.title)}
                    disabled={addingId !== null}
                    aria-label={`Add ${product.title} to cart`}
                    className="flex items-center justify-center gap-2 rounded-xl bg-violet-600 px-5 py-3.5 font-semibold text-white transition hover:bg-violet-700 disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    {addingId === product._id ? (
                      <Loader2 size={19} className="animate-spin" />
                    ) : (
                      <ShoppingCart size={19} />
                    )}
                    {addingId === product._id ? "Adding..." : "Add to Cart"}
                  </button>

                  <Link
                    href="/checkout"
                    className="flex items-center justify-center gap-2 rounded-xl border border-gray-200 bg-white px-5 py-3.5 text-sm font-semibold text-gray-800 transition hover:border-violet-300 hover:text-violet-600"
                  >
                    Buy Now
                    <Download size={18} />
                  </Link>
                </div>
              </div>

              {/* Trust */}
              <div className="mt-6 space-y-4">
                <div className="flex items-center gap-3 text-sm text-gray-600">
                  <ShieldCheck className="text-emerald-500" size={20} />
                  Secure payment protection
                </div>

                <div className="flex items-center gap-3 text-sm text-gray-600">
                  <Download className="text-emerald-500" size={20} />
                  Instant digital download
                </div>

                <div className="flex items-center gap-3 text-sm text-gray-600">
                  <CheckCircle2 className="text-emerald-500" size={20} />
                  Lifetime product access
                </div>
              </div>
            </div>
          </div>

          {/* Features */}
          <section className="mt-20 rounded-3xl border border-gray-200 bg-white p-7 md:p-10">
            <h2 className="text-2xl font-bold text-gray-950">
              Product Features
            </h2>

            <p className="mt-2 text-sm text-gray-500">
              Everything included with this digital product.
            </p>

            <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {(product.features ?? []).length > 0 ? (
                product.features.map((feature) => (
                  <div key={feature} className="flex items-center gap-3">
                    <CheckCircle2
                      size={20}
                      className="shrink-0 text-violet-600"
                    />
                    <span className="text-sm text-gray-700">
                      {feature}
                    </span>
                  </div>
                ))
              ) : (
                <p className="text-sm text-gray-500">
                  No features listed for this product.
                </p>
              )}
            </div>

            {(product.tags ?? []).length > 0 && (
              <div className="mt-8 flex flex-wrap gap-2 border-t border-gray-100 pt-6">
                {product.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full bg-violet-50 px-3 py-1 text-xs font-semibold text-violet-700"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            )}
          </section>
        </div>
      </main>

      <Footer />
    </>
  );
}
