"use client";

import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import Navbar from "@/components/layout/navbar";
import Footer from "@/components/layout/footer";
import ProductForm from "@/components/seller/product-form";

export default function NewProductPage() {
  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-slate-50 px-4 py-10">
        <div className="mx-auto max-w-5xl">
          <Link
            href="/seller/products"
            className="mb-6 inline-flex items-center gap-2 text-sm font-medium text-slate-500 hover:text-violet-600"
          >
            <ArrowLeft size={16} />
            Back to Products
          </Link>

          <div className="mb-8">
            <p className="mb-2 text-sm font-semibold text-violet-600">
              SELLER CENTER
            </p>
            <h1 className="text-3xl font-bold tracking-tight text-slate-900">
              Create New Product
            </h1>
            <p className="mt-2 text-slate-500">
              Share your digital creation with the PixelMart community.
            </p>
          </div>

          <ProductForm mode="create" />
        </div>
      </main>

      <Footer />
    </>
  );
}
