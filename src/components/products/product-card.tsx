"use client";

import Link from "next/link";
import {
  Heart,
  Star,
  Download,
  ArrowUpRight,
  ShoppingCart,
  Loader2,
} from "lucide-react";

import { useAddToCart } from "@/hooks/use-add-to-cart";

interface ProductCardProps {
  id: string;
  title: string;
  description: string;
  category: string;
  price: number;
  oldPrice?: number;
  rating: number;
  reviews: number;
  seller: string;
  badge?: string;
  gradient: string;
}

const ProductCard = ({
  id,
  title,
  description,
  category,
  price,
  oldPrice,
  rating,
  reviews,
  seller,
  badge,
  gradient,
}: ProductCardProps) => {
  const { addingId, addToCart } = useAddToCart();
  const adding = addingId === id;

  return (
    <div className="group overflow-hidden rounded-2xl border border-gray-200 bg-white transition duration-300 hover:-translate-y-1 hover:border-violet-200 hover:shadow-xl hover:shadow-violet-100/50">

      {/* Product Preview */}
      <div className={`relative flex h-52 items-center justify-center overflow-hidden ${gradient}`}>
        {badge && (
          <span className="absolute left-4 top-4 rounded-full bg-white px-3 py-1 text-xs font-semibold text-violet-700 shadow-sm">
            {badge}
          </span>
        )}

        <button
          type="button"
          aria-label="Add to wishlist"
          className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full bg-white text-gray-600 shadow-sm transition hover:text-red-500"
        >
          <Heart size={17} />
        </button>

        <div className="text-center transition duration-300 group-hover:scale-105">
          <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-2xl border border-white/40 bg-white/30 text-3xl font-bold text-white shadow-lg backdrop-blur-md">
            {title.charAt(0)}
          </div>
          <p className="mt-3 text-sm font-semibold text-white">
            {category}
          </p>
        </div>

        <Link
          href={`/products/${id}`}
          aria-label={`View ${title}`}
          className="absolute bottom-4 right-4 flex h-9 w-9 translate-y-3 items-center justify-center rounded-full bg-white text-gray-900 opacity-0 shadow transition group-hover:translate-y-0 group-hover:opacity-100"
        >
          <ArrowUpRight size={18} />
        </Link>
      </div>

      {/* Product Information */}
      <div className="p-5">
        <p className="text-xs font-medium uppercase tracking-wider text-violet-600">
          {category}
        </p>

        <Link href={`/products/${id}`}>
          <h3 className="mt-2 line-clamp-1 text-lg font-semibold text-gray-900 transition hover:text-violet-600">
            {title}
          </h3>
        </Link>

        <p className="mt-2 line-clamp-2 min-h-10 text-sm leading-5 text-gray-500">
          {description}
        </p>

        <div className="mt-4 flex items-center justify-between">
          <div className="flex items-center gap-1">
            <Star size={15} className="fill-amber-400 text-amber-400" />
            <span className="text-sm font-semibold text-gray-800">
              {rating}
            </span>
            <span className="text-xs text-gray-400">
              ({reviews})
            </span>
          </div>

          <span className="text-xs text-gray-500">
            {seller}
          </span>
        </div>

        <div className="mt-4 border-t border-gray-100 pt-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="text-xl font-bold text-gray-900">
                ${price}
              </span>

              {oldPrice && (
                <span className="text-sm text-gray-400 line-through">
                  ${oldPrice}
                </span>
              )}
            </div>

            <Link
              href={`/products/${id}`}
              className="inline-flex items-center gap-1 rounded-full border border-gray-200 px-3.5 py-1.5 text-sm font-medium text-gray-700 transition hover:border-violet-300 hover:text-violet-600"
            >
              <Download size={14} />
              View
            </Link>
          </div>

          <button
            type="button"
            onClick={() => void addToCart(id, title)}
            disabled={adding}
            aria-label={`Add ${title} to cart`}
            className="mt-3 flex w-full items-center justify-center gap-2 rounded-full bg-violet-600 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-violet-700 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {adding ? (
              <Loader2 size={15} className="animate-spin" />
            ) : (
              <ShoppingCart size={15} />
            )}
            {adding ? "Adding..." : "Add to Cart"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
