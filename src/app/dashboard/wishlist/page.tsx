
"use client";

import { useState } from "react";
import Link from "next/link";
import Navbar from "@/components/layout/navbar";
import Footer from "@/components/layout/footer";
import {
  ArrowLeft,
  Heart,
  ShoppingCart,
  Trash2,
  Star,
  Sparkles,
} from "lucide-react";

const initialWishlist = [
  {
    id: "modern-dashboard",
    name: "Modern Dashboard UI Kit",
    category: "UI Kits",
    seller: "Pixel Studio",
    price: 29,
    oldPrice: 49,
    rating: 4.9,
    gradient: "from-violet-500 to-indigo-600",
    label: "Bestseller",
  },
  {
    id: "creative-agency",
    name: "Creative Agency Website",
    category: "Templates",
    seller: "DesignCraft",
    price: 39,
    oldPrice: 59,
    rating: 4.8,
    gradient: "from-orange-400 to-pink-500",
    label: "Popular",
  },
  {
    id: "icon-collection",
    name: "Premium Icon Collection",
    category: "Graphics",
    seller: "IconLab",
    price: 19,
    oldPrice: 29,
    rating: 4.9,
    gradient: "from-cyan-500 to-blue-600",
    label: "Trending",
  },
];

export default function WishlistPage() {
  const [items, setItems] = useState(initialWishlist);

  const removeItem = (id: string) => {
    setItems((current) => current.filter((item) => item.id !== id));
  };

  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-slate-50 px-4 py-10">
        <div className="mx-auto max-w-6xl">
          <Link
            href="/dashboard"
            className="mb-7 inline-flex items-center gap-2 text-sm font-medium text-slate-500 transition hover:text-violet-600"
          >
            <ArrowLeft size={17} />
            Back to Dashboard
          </Link>

          <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <p className="mb-2 text-sm font-semibold uppercase tracking-wider text-pink-600">
                YOUR COLLECTION
              </p>
              <h1 className="text-3xl font-bold tracking-tight text-slate-900">
                My Wishlist
              </h1>
              <p className="mt-2 text-sm text-slate-500">
                Keep track of the digital products you love.
              </p>
            </div>

            <div className="flex w-fit items-center gap-2 rounded-xl border border-pink-100 bg-pink-50 px-4 py-3 text-sm font-semibold text-pink-600">
              <Heart size={17} fill="currentColor" />
              {items.length} Saved Items
            </div>
          </div>

          {items.length > 0 ? (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {items.map((item) => (
                <article
                  key={item.id}
                  className="group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
                >
                  <div
                    className={`relative flex h-48 items-center justify-center overflow-hidden bg-gradient-to-br ${item.gradient}`}
                  >
                    <div className="absolute inset-0 opacity-10">
                      <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full border-[20px] border-white" />
                      <div className="absolute -bottom-16 -left-10 h-48 w-48 rounded-full border-[20px] border-white" />
                    </div>

                    <div className="relative text-center text-white">
                      <Sparkles size={38} className="mx-auto mb-2" />
                      <p className="text-lg font-bold">{item.category}</p>
                      <p className="mt-1 text-xs text-white/80">
                        Premium Digital Product
                      </p>
                    </div>

                    <span className="absolute left-4 top-4 rounded-full bg-white/95 px-3 py-1 text-xs font-bold text-violet-700">
                      {item.label}
                    </span>

                    <button
                      type="button"
                      onClick={() => removeItem(item.id)}
                      aria-label={`Remove ${item.name} from wishlist`}
                      className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full bg-white text-pink-600 shadow-sm transition hover:bg-pink-50"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>

                  <div className="p-5">
                    <p className="text-xs font-medium text-violet-600">
                      {item.category}
                    </p>

                    <h2 className="mt-2 line-clamp-1 text-lg font-bold text-slate-900">
                      {item.name}
                    </h2>

                    <p className="mt-1 text-sm text-slate-500">
                      By {item.seller}
                    </p>

                    <div className="mt-3 flex items-center gap-1 text-sm">
                      <Star
                        size={15}
                        fill="#FBBF24"
                        className="text-amber-400"
                      />
                      <span className="font-semibold text-slate-800">
                        {item.rating}
                      </span>
                      <span className="text-slate-400">Rating</span>
                    </div>

                    <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4">
                      <div className="flex items-center gap-2">
                        <span className="text-xl font-bold text-slate-900">
                          ${item.price}
                        </span>
                        <span className="text-sm text-slate-400 line-through">
                          ${item.oldPrice}
                        </span>
                      </div>

                      <Link
                        href={`/products/${item.id}`}
                        className="inline-flex items-center gap-2 rounded-xl bg-violet-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-violet-700"
                      >
                        <ShoppingCart size={16} />
                        View
                      </Link>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="rounded-2xl border border-slate-200 bg-white px-6 py-16 text-center">
              <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-pink-50 text-pink-500">
                <Heart size={30} />
              </div>
              <h2 className="text-xl font-bold text-slate-900">
                Your wishlist is empty
              </h2>
              <p className="mt-2 text-sm text-slate-500">
                Explore our marketplace and save products you love.
              </p>
              <Link
                href="/products"
                className="mt-6 inline-flex items-center rounded-xl bg-violet-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-violet-700"
              >
                Explore Products
              </Link>
            </div>
          )}
        </div>
      </main>

      <Footer />
    </>
  );
}
