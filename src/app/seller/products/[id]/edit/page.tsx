"use client";

import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import { useParams } from "next/navigation";
import {
  ArrowLeft,
  Package,
  AlertCircle,
  Loader2,
} from "lucide-react";
import Navbar from "@/components/layout/navbar";
import Footer from "@/components/layout/footer";
import apiRequest, { type ApiResponse } from "@/lib/api";
import ProductForm, {
  type ProductFormValues,
} from "@/components/seller/product-form";

interface SellerProduct {
  _id: string;
  title: string;
  description: string;
  price: number;
  discountPrice?: number;
  thumbnail: string;
  status: "pending" | "approved" | "rejected" | "archived";
  categoryId:
    | { _id?: string; name?: string; slug?: string }
    | string;
  tags?: string[];
  features?: string[];
}

const toInitialValues = (product: SellerProduct): ProductFormValues => ({
  categoryId:
    typeof product.categoryId === "object" && product.categoryId
      ? product.categoryId._id ?? ""
      : product.categoryId ?? "",
  title: product.title,
  description: product.description,
  price: String(product.price),
  discountPrice:
    product.discountPrice !== undefined
      ? String(product.discountPrice)
      : "",
  thumbnail: product.thumbnail,
  productFileUrl: "",
  tags: product.tags ?? [],
  features: product.features ?? [],
});

export default function EditProductPage() {
  const params = useParams<{ id: string }>();
  const productId = params.id;

  const [product, setProduct] = useState<SellerProduct | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchProduct = useCallback(async () => {
    try {
      setLoading(true);
      setError("");

      const response = await apiRequest<ApiResponse<SellerProduct[]>>(
        "/api/v1/products/my-products"
      );

      const found = response.data.find((item) => item._id === productId);

      if (!found) {
        setError("Product not found in your store.");
        return;
      }

      setProduct(found);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Unable to load the product."
      );
    } finally {
      setLoading(false);
    }
  }, [productId]);

  useEffect(() => {
    void fetchProduct();
  }, [fetchProduct]);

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
              Edit Product
            </h1>
            <p className="mt-2 text-slate-500">
              Update your product. Edited products are re-submitted for
              admin approval.
            </p>
          </div>

          {loading && (
            <div className="flex flex-col items-center justify-center rounded-2xl border border-slate-200 bg-white py-20 shadow-sm">
              <Loader2
                size={32}
                className="animate-spin text-violet-600"
              />
              <p className="mt-4 text-sm text-slate-500">
                Loading your product...
              </p>
            </div>
          )}

          {!loading && error && (
            <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center shadow-sm">
              <AlertCircle
                size={42}
                className="mx-auto text-amber-500"
              />
              <h2 className="mt-4 text-xl font-bold text-slate-900">
                {error}
              </h2>
              <p className="mt-2 text-sm text-slate-500">
                Only your own pending or rejected products can be edited.
              </p>
              <Link
                href="/seller/products"
                className="mt-6 inline-flex items-center gap-2 rounded-xl bg-violet-600 px-6 py-3 text-sm font-semibold text-white hover:bg-violet-700"
              >
                <Package size={16} />
                Back to My Products
              </Link>
            </div>
          )}

          {!loading && !error && product && (
            <ProductForm
              mode="edit"
              productId={product._id}
              initialValues={toInitialValues(product)}
            />
          )}
        </div>
      </main>

      <Footer />
    </>
  );
}
