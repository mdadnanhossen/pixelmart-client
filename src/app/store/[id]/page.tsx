"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import {
  Store,
  MapPin,
  Globe,
  Star,
  Package,
  Users,
  ShoppingBag,
  ShieldCheck,
  Search,
  ArrowLeft,
} from "lucide-react";
import { useState } from "react";
import Navbar from "@/components/layout/navbar";
import Footer from "@/components/layout/footer";

const products = [
  {
    id: "modern-dashboard",
    name: "Modern Dashboard UI Kit",
    category: "UI Kits",
    price: 29,
    oldPrice: 49,
    rating: 4.9,
    reviews: 124,
    sales: 320,
    gradient: "from-violet-500 to-indigo-700",
    badge: "Bestseller",
  },
  {
    id: "creative-agency",
    name: "Creative Agency Website",
    category: "Templates",
    price: 39,
    oldPrice: 59,
    rating: 4.8,
    reviews: 86,
    sales: 186,
    gradient: "from-pink-500 to-rose-600",
    badge: "Popular",
  },
  {
    id: "icon-collection",
    name: "Premium Icon Collection",
    category: "Graphics",
    price: 19,
    oldPrice: 29,
    rating: 4.9,
    reviews: 210,
    sales: 420,
    gradient: "from-cyan-500 to-blue-600",
    badge: "Trending",
  },
  {
    id: "portfolio-kit",
    name: "Developer Portfolio Kit",
    category: "Templates",
    price: 25,
    oldPrice: 35,
    rating: 4.7,
    reviews: 64,
    sales: 120,
    gradient: "from-amber-400 to-orange-600",
    badge: "New",
  },
];

export default function PublicStorePage() {
  const params = useParams();
  const [search, setSearch] = useState("");

  const storeId = String(params.id);

  const store = {
    name: storeId === "pixel-creative-studio"
      ? "Pixel Creative Studio"
      : "Digital Creator Studio",
    description:
      "We create premium digital products, modern UI kits, creative templates, and design resources for designers and developers.",
    location: "Khulna, Bangladesh",
    rating: "4.9",
    reviews: "186",
    products: "24",
    customers: "428",
  };

  const filteredProducts = products.filter((product) =>
    product.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-slate-50">
        {/* Store Banner */}
        <section className="relative h-64 overflow-hidden bg-gradient-to-r from-violet-800 via-indigo-700 to-blue-700 sm:h-80">
          <div className="absolute -left-20 -top-32 h-96 w-96 rounded-full border-[45px] border-white/10" />
          <div className="absolute -bottom-40 right-10 h-96 w-96 rounded-full border-[45px] border-white/10" />

          <div className="relative mx-auto flex h-full max-w-7xl items-center px-4">
            <div className="text-white">
              <p className="mb-3 text-sm font-semibold tracking-[0.2em] text-violet-200">
                OFFICIAL SELLER STORE
              </p>
              <h1 className="text-3xl font-bold sm:text-5xl">
                {store.name}
              </h1>
              <p className="mt-3 max-w-xl text-sm leading-7 text-violet-100 sm:text-base">
                Discover premium digital creations made for modern creators.
              </p>
            </div>
          </div>
        </section>

        <div className="mx-auto max-w-7xl px-4 pb-16">
          {/* Store Profile */}
          <section className="relative -mt-10 mb-10 rounded-3xl border border-slate-200 bg-white p-6 shadow-lg sm:p-8">
            <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
              <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
                <div className="flex h-24 w-24 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-500 to-indigo-700 text-white shadow-lg">
                  <Store size={42} />
                </div>

                <div>
                  <div className="mb-2 flex flex-wrap items-center gap-2">
                    <h2 className="text-2xl font-bold text-slate-900">
                      {store.name}
                    </h2>
                    <ShieldCheck
                      size={21}
                      className="text-emerald-500"
                    />
                  </div>

                  <p className="max-w-2xl text-sm leading-7 text-slate-500">
                    {store.description}
                  </p>

                  <div className="mt-3 flex flex-wrap gap-4 text-xs text-slate-500">
                    <span className="flex items-center gap-1">
                      <MapPin size={14} />
                      {store.location}
                    </span>
                    <span className="flex items-center gap-1">
                      <Star
                        size={14}
                        className="fill-amber-400 text-amber-400"
                      />
                      {store.rating} Store Rating
                    </span>
                    <span className="flex items-center gap-1">
                      <Globe size={14} />
                      Online Store
                    </span>
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={() =>
                  alert("Follow functionality will be connected later.")
                }
                className="rounded-xl bg-violet-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-violet-700"
              >
                Follow Store
              </button>
            </div>
          </section>

          {/* Statistics */}
          <section className="mb-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                label: "Total Products",
                value: store.products,
                icon: Package,
              },
              {
                label: "Happy Customers",
                value: store.customers,
                icon: Users,
              },
              {
                label: "Store Rating",
                value: store.rating,
                icon: Star,
              },
              {
                label: "Total Reviews",
                value: store.reviews,
                icon: ShoppingBag,
              },
            ].map((stat) => (
              <div
                key={stat.label}
                className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
              >
                <div className="mb-4 flex items-center justify-between">
                  <p className="text-sm text-slate-500">{stat.label}</p>
                  <stat.icon
                    size={20}
                    className="text-violet-600"
                  />
                </div>
                <h3 className="text-2xl font-bold text-slate-900">
                  {stat.value}
                </h3>
              </div>
            ))}
          </section>

          {/* Products */}
          <section>
            <div className="mb-7 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
              <div>
                <p className="mb-2 text-sm font-semibold text-violet-600">
                  EXPLORE THE COLLECTION
                </p>
                <h2 className="text-2xl font-bold text-slate-900">
                  Store Products
                </h2>
                <p className="mt-2 text-sm text-slate-500">
                  Explore digital products from this seller.
                </p>
              </div>

              <div className="relative">
                <Search
                  size={17}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                />
                <input
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search store products..."
                  className="w-full rounded-xl border border-slate-200 bg-white py-3 pl-10 pr-4 text-sm outline-none focus:border-violet-500 sm:w-72"
                />
              </div>
            </div>

            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {filteredProducts.map((product) => (
                <article
                  key={product.id}
                  className="group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl"
                >
                  <div
                    className={`relative flex h-48 items-center justify-center bg-gradient-to-br ${product.gradient}`}
                  >
                    <div className="absolute left-4 top-4 rounded-full bg-white/20 px-3 py-1 text-xs font-semibold text-white backdrop-blur">
                      {product.badge}
                    </div>

                    <Package
                      size={55}
                      className="text-white/90 transition group-hover:scale-110"
                    />
                  </div>

                  <div className="p-5">
                    <p className="text-xs font-semibold text-violet-600">
                      {product.category}
                    </p>

                    <h3 className="mt-2 font-bold text-slate-900">
                      {product.name}
                    </h3>

                    <div className="mt-3 flex items-center gap-1 text-xs text-slate-500">
                      <Star
                        size={14}
                        className="fill-amber-400 text-amber-400"
                      />
                      {product.rating}
                      <span>({product.reviews} reviews)</span>
                    </div>

                    <div className="mt-4 flex items-center justify-between">
                      <div>
                        <span className="text-lg font-bold text-slate-900">
                          ${product.price}
                        </span>
                        <span className="ml-2 text-xs text-slate-400 line-through">
                          ${product.oldPrice}
                        </span>
                      </div>

                      <Link
                        href={`/products/${product.id}`}
                        className="rounded-lg bg-violet-600 px-3 py-2 text-xs font-semibold text-white hover:bg-violet-700"
                      >
                        View Product
                      </Link>
                    </div>
                  </div>
                </article>
              ))}
            </div>

            {filteredProducts.length === 0 && (
              <div className="rounded-2xl border border-slate-200 bg-white py-16 text-center">
                <Package
                  size={35}
                  className="mx-auto mb-3 text-slate-300"
                />
                <h3 className="font-semibold text-slate-800">
                  No products found
                </h3>
                <p className="mt-1 text-sm text-slate-500">
                  Try another product name.
                </p>
              </div>
            )}
          </section>

          <div className="mt-12">
            <Link
              href="/products"
              className="inline-flex items-center gap-2 text-sm font-semibold text-violet-600 hover:text-violet-800"
            >
              <ArrowLeft size={16} />
              Explore All Products
            </Link>
          </div>
        </div>
      </main>

      <Footer />
    </>
  );
}