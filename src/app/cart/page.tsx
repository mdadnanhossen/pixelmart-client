
"use client";

import Link from "next/link";
import { useEffect, useState, useSyncExternalStore } from "react";
import Navbar from "@/components/layout/navbar";
import Footer from "@/components/layout/footer";
import { toast } from "@/components/ui/toast";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";

import {
  ShoppingBag,
  ShoppingCart,
  Trash2,
  ArrowRight,
  ShieldCheck,
  Loader2,
  TriangleAlert,
  LogIn,
  RefreshCw,
} from "lucide-react";

import { ApiError, getApiErrorMessage } from "@/lib/api";
import ProductThumbnail from "@/components/products/product-thumbnail";
import {
  bumpCartVersion,
  cartService,
  getCartVersion,
  subscribeCartVersion,
  type CartItem,
  type CartSummary,
} from "@/services/cart.service";

type CartLoadError = {
  kind: "auth" | "forbidden" | "error";
  message: string;
};

export default function CartPage() {
  const [cart, setCart] = useState<CartSummary | null>(null);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState<CartLoadError | null>(null);
  const [removingId, setRemovingId] = useState<string | null>(null);
  const [clearing, setClearing] = useState(false);
  const [confirmClear, setConfirmClear] = useState(false);

  // Shared cart version: every mutation bumps it, which refreshes both this
  // page and the Navbar badge at the same time.
  const version = useSyncExternalStore(
    subscribeCartVersion,
    getCartVersion,
    getCartVersion
  );

  useEffect(() => {
    let active = true;

    async function loadCart() {
      try {
        const response = await cartService.getCart();
        if (active) {
          setCart(response.data);
          setLoadError(null);
        }
      } catch (error) {
        if (!active) return;

        if (error instanceof ApiError && error.status === 401) {
          setLoadError({
            kind: "auth",
            message: "Please sign in to view your shopping cart.",
          });
        } else if (error instanceof ApiError && error.status === 403) {
          setLoadError({
            kind: "forbidden",
            message: "Only Buyer accounts can use the shopping cart.",
          });
        } else {
          setLoadError({
            kind: "error",
            message: getApiErrorMessage(error, "Unable to load your cart."),
          });
        }
        setCart(null);
      } finally {
        if (active) setLoading(false);
      }
    }

    void loadCart();

    return () => {
      active = false;
    };
  }, [version]);

  const handleRemove = async (item: CartItem) => {
    if (removingId) return;

    setRemovingId(item.productId);
    try {
      await cartService.removeFromCart(item.productId);
      // Bumps the shared version → this page and the Navbar badge refetch.
      bumpCartVersion();
      toast.add({
        type: "success",
        title: "Removed from cart",
        description: `"${item.product.title}" was removed from your cart.`,
      });
    } catch (error) {
      toast.add({
        type: "error",
        title: "Could not remove item",
        description:
          error instanceof ApiError && error.status === 401
            ? "Your session expired. Please sign in again."
            : getApiErrorMessage(error),
      });
      if (error instanceof ApiError && error.status === 401) bumpCartVersion();
    } finally {
      setRemovingId(null);
    }
  };

  const handleClearCart = async () => {
    setConfirmClear(false);
    setClearing(true);

    try {
      await cartService.clearCart();
      bumpCartVersion();
      toast.add({
        type: "success",
        title: "Cart cleared",
        description: "All products were removed from your cart.",
      });
    } catch (error) {
      toast.add({
        type: "error",
        title: "Could not clear cart",
        description:
          error instanceof ApiError && error.status === 401
            ? "Your session expired. Please sign in again."
            : getApiErrorMessage(error),
      });
      if (error instanceof ApiError && error.status === 401) bumpCartVersion();
    } finally {
      setClearing(false);
    }
  };

  const items = cart?.items ?? [];
  const itemCount = cart?.itemCount ?? 0;
  const unavailableCount = cart?.unavailableCount ?? 0;
  const subtotal = cart?.subtotal ?? 0;
  const total = cart?.total ?? 0;

  // -------------------------------------------------------------------------
  // Loading skeleton
  // -------------------------------------------------------------------------
  const loadingState = (
    <div
      className="grid items-start gap-8 lg:grid-cols-3"
      aria-busy="true"
      aria-label="Loading cart"
    >
      <div className="space-y-5 lg:col-span-2">
        {Array.from({ length: 3 }).map((_, index) => (
          <div
            key={index}
            className="flex animate-pulse gap-5 rounded-2xl border border-gray-200 bg-white p-5"
          >
            <div className="h-28 w-full shrink-0 rounded-xl bg-gray-100 sm:w-32" />
            <div className="flex-1 space-y-3">
              <div className="h-3.5 w-24 rounded bg-gray-100" />
              <div className="h-5 w-2/3 rounded bg-gray-100" />
              <div className="h-4 w-40 rounded bg-gray-100" />
            </div>
          </div>
        ))}
      </div>

      <div className="animate-pulse space-y-4 rounded-2xl border border-gray-200 bg-white p-6">
        <div className="h-6 w-36 rounded bg-gray-100" />
        <div className="h-4 rounded bg-gray-100" />
        <div className="h-4 rounded bg-gray-100" />
        <div className="h-10 rounded bg-gray-100" />
      </div>
    </div>
  );

  // -------------------------------------------------------------------------
  // Error / auth states
  // -------------------------------------------------------------------------
  let errorState: React.ReactNode = null;

  if (loadError) {
    if (loadError.kind === "auth") {
      errorState = (
        <div className="flex min-h-[450px] flex-col items-center justify-center rounded-3xl border border-dashed border-gray-300 bg-white px-5 text-center">
          <div className="flex h-20 w-20 items-center justify-center rounded-full bg-violet-50">
            <LogIn size={34} className="text-violet-600" />
          </div>

          <h2 className="mt-6 text-2xl font-bold text-gray-900">
            Sign in to view your cart
          </h2>

          <p className="mt-3 max-w-sm text-sm leading-6 text-gray-500">
            {loadError.message} Your cart is saved to your account and will
            be waiting for you.
          </p>

          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/login"
              className="flex items-center gap-2 rounded-xl bg-violet-600 px-6 py-3 font-semibold text-white transition hover:bg-violet-700"
            >
              <LogIn size={17} />
              Sign In
            </Link>

            <Link
              href="/products"
              className="rounded-xl border border-gray-200 bg-white px-6 py-3 font-semibold text-gray-700 transition hover:border-violet-300 hover:text-violet-600"
            >
              Continue Shopping
            </Link>
          </div>
        </div>
      );
    } else if (loadError.kind === "forbidden") {
      errorState = (
        <div className="flex min-h-[450px] flex-col items-center justify-center rounded-3xl border border-dashed border-gray-300 bg-white px-5 text-center">
          <div className="flex h-20 w-20 items-center justify-center rounded-full bg-amber-50">
            <TriangleAlert size={34} className="text-amber-500" />
          </div>

          <h2 className="mt-6 text-2xl font-bold text-gray-900">
            Buyer account required
          </h2>

          <p className="mt-3 max-w-sm text-sm leading-6 text-gray-500">
            {loadError.message} Seller and Admin accounts cannot add products
            to a shopping cart.
          </p>

          <Link
            href="/products"
            className="mt-7 flex items-center gap-2 rounded-xl bg-violet-600 px-6 py-3 font-semibold text-white transition hover:bg-violet-700"
          >
            <ShoppingCart size={18} />
            Explore Products
          </Link>
        </div>
      );
    } else {
      errorState = (
        <div className="flex min-h-[450px] flex-col items-center justify-center rounded-3xl border border-red-100 bg-white px-5 text-center">
          <div className="flex h-20 w-20 items-center justify-center rounded-full bg-red-50">
            <TriangleAlert size={34} className="text-red-500" />
          </div>

          <h2 className="mt-6 text-2xl font-bold text-gray-900">
            Unable to load your cart
          </h2>

          <p className="mt-3 max-w-sm text-sm leading-6 text-red-500">
            {loadError.message}
          </p>

          <button
            type="button"
            onClick={() => bumpCartVersion()}
            className="mt-7 flex items-center gap-2 rounded-xl bg-violet-600 px-6 py-3 font-semibold text-white transition hover:bg-violet-700"
          >
            <RefreshCw size={17} />
            Try Again
          </button>
        </div>
      );
    }
  }

  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-gray-50">
        {/* Page Header */}
        <section className="border-b bg-white">
          <div className="mx-auto max-w-7xl px-5 py-12 lg:px-8">
            <span className="text-sm font-semibold uppercase tracking-widest text-violet-600">
              Your Shopping Bag
            </span>

            <h1 className="mt-3 text-4xl font-bold tracking-tight text-gray-950">
              Shopping Cart
            </h1>

            <p className="mt-3 text-gray-500">
              Review your selected digital products before checkout.
            </p>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-5 py-12 lg:px-8">
          {loading ? (
            loadingState
          ) : loadError ? (
            errorState
          ) : cart && items.length > 0 ? (
            <div className="grid items-start gap-8 lg:grid-cols-3">
              {/* Cart Items */}
              <div className="space-y-5 lg:col-span-2">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <h2 className="text-xl font-bold text-gray-900">
                    Cart Items ({itemCount})
                  </h2>

                  <button
                    type="button"
                    onClick={() => setConfirmClear(true)}
                    disabled={clearing || removingId !== null}
                    className="flex items-center gap-2 text-sm font-semibold text-red-500 transition hover:text-red-600 disabled:opacity-50"
                  >
                    {clearing ? (
                      <Loader2 size={15} className="animate-spin" />
                    ) : (
                      <Trash2 size={15} />
                    )}
                    {clearing ? "Clearing..." : "Clear Cart"}
                  </button>
                </div>

                {unavailableCount > 0 && (
                  <div className="flex items-start gap-3 rounded-2xl border border-amber-200 bg-amber-50 px-4 py-3.5 text-sm text-amber-700">
                    <TriangleAlert
                      size={17}
                      className="mt-0.5 shrink-0 text-amber-500"
                    />
                    <span>
                      {unavailableCount}{" "}
                      {unavailableCount === 1 ? "product is" : "products are"}{" "}
                      currently unavailable and{" "}
                      {unavailableCount === 1 ? "is" : "are"} not included in
                      your total. Remove {unavailableCount === 1 ? "it" : "them"}{" "}
                      to continue.
                    </span>
                  </div>
                )}

                {items.map((item) => {
                  const product = item.product;
                  const hasDiscount =
                    typeof product.discountPrice === "number" &&
                    product.discountPrice < product.price;
                  const regular = product.price;
                  const discount = product.discountPrice ?? product.price;
                  const unit = product.unitPrice;
                  const percentOff =
                    regular > 0
                      ? Math.round(((regular - unit) / regular) * 100)
                      : 0;
                  const isRemoving = removingId === item.productId;

                  return (
                    <div
                      key={item._id}
                      className={`rounded-2xl border bg-white p-5 ${
                        product.isAvailable
                          ? "border-gray-200"
                          : "border-amber-300"
                      }`}
                    >
                      {!product.isAvailable && (
                        <div className="mb-4 flex items-start gap-2.5 rounded-xl bg-amber-50 px-3.5 py-2.5 text-xs font-medium text-amber-700">
                          <TriangleAlert
                            size={15}
                            className="mt-0.5 shrink-0 text-amber-500"
                          />
                          <span>
                            This product is currently unavailable (it is no
                            longer approved for sale) and is not included in
                            your total.
                          </span>
                        </div>
                      )}

                      <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
                        {/* Thumbnail */}
                        <Link
                          href={`/products/${product._id}`}
                          aria-label={`View ${product.title}`}
                          className="block shrink-0 overflow-hidden rounded-xl border border-gray-100 bg-gray-50"
                        >
                          <div className="h-28 w-full sm:h-24 sm:w-32">
                            <ProductThumbnail
                              src={product.thumbnail}
                              alt={product.title}
                              imgClassName="h-full w-full object-cover"
                              fallback={
                                <div className="flex h-full w-full items-center justify-center text-3xl font-bold text-violet-500">
                                  {product.title.charAt(0)}
                                </div>
                              }
                            />
                          </div>
                        </Link>

                        {/* Product info */}
                        <div className="min-w-0 flex-1">
                          <Link href={`/products/${product._id}`}>
                            <h3 className="font-bold text-gray-900 transition hover:text-violet-600">
                              {product.title}
                            </h3>
                          </Link>

                          {/* Prices: regular, discount and final unit price */}
                          <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1">
                            <span className="text-xl font-bold text-gray-950">
                              ${unit.toFixed(2)}
                            </span>

                            {hasDiscount && (
                              <span className="text-sm text-gray-400 line-through">
                                ${regular.toFixed(2)}
                              </span>
                            )}

                            {hasDiscount && percentOff > 0 && (
                              <span className="rounded-full bg-emerald-100 px-2.5 py-0.5 text-xs font-bold text-emerald-700">
                                {percentOff}% OFF
                              </span>
                            )}
                          </div>

                          <p className="mt-1 text-xs text-gray-500">
                            {hasDiscount
                              ? `Regular $${regular.toFixed(2)} · Discount $${discount.toFixed(2)} · Final unit price $${unit.toFixed(2)}`
                              : `Final unit price $${unit.toFixed(2)}`}
                          </p>
                        </div>

                        {/* Remove */}
                        <div className="flex items-center justify-between gap-4 sm:flex-col sm:items-end">
                          <span className="text-xs font-medium text-gray-400 sm:mb-1">
                            1 unit
                          </span>

                          <button
                            type="button"
                            onClick={() => void handleRemove(item)}
                            disabled={removingId !== null}
                            className="flex items-center gap-2 text-sm font-medium text-gray-400 transition hover:text-red-500 disabled:cursor-not-allowed disabled:opacity-50"
                          >
                            {isRemoving ? (
                              <Loader2 size={15} className="animate-spin" />
                            ) : (
                              <Trash2 size={15} />
                            )}
                            {isRemoving ? "Removing..." : "Remove"}
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Order Summary */}
              <aside className="rounded-2xl border border-gray-200 bg-white p-6 lg:sticky lg:top-28">
                <h2 className="text-xl font-bold text-gray-900">
                  Order Summary
                </h2>

                <div className="mt-7 space-y-4 text-sm">
                  <div className="flex justify-between text-gray-500">
                    <span>
                      Items ({itemCount})
                    </span>
                    <span className="font-semibold text-gray-900">
                      ${subtotal.toFixed(2)}
                    </span>
                  </div>

                  {unavailableCount > 0 && (
                    <div className="flex justify-between text-amber-600">
                      <span>
                        Unavailable ({unavailableCount}) excluded
                      </span>
                      <span className="font-semibold">Not counted</span>
                    </div>
                  )}

                  <div className="border-t border-gray-100 pt-5">
                    <div className="flex justify-between">
                      <span className="font-semibold text-gray-900">
                        Total
                      </span>

                      <span className="text-2xl font-bold text-gray-950">
                        ${total.toFixed(2)}
                      </span>
                    </div>
                  </div>
                </div>

                <p className="mt-4 text-xs leading-5 text-gray-400">
                  All prices are calculated and verified by PixelMart. Digital
                  products are delivered instantly after payment.
                </p>

                {/* Actions */}
                <Link
                  href="/checkout"
                  className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-violet-600 py-3.5 font-semibold text-white transition hover:bg-violet-700"
                >
                  Proceed to Checkout
                  <ArrowRight size={18} />
                </Link>

                <Link
                  href="/products"
                  className="mt-3 flex w-full items-center justify-center gap-2 rounded-xl border border-gray-200 bg-white py-3.5 font-semibold text-gray-700 transition hover:border-violet-300 hover:text-violet-600"
                >
                  <ShoppingCart size={17} />
                  Continue Shopping
                </Link>

                <div className="mt-5 flex items-center justify-center gap-2 text-xs text-gray-500">
                  <ShieldCheck size={16} className="text-emerald-500" />
                  Secure checkout experience
                </div>
              </aside>
            </div>
          ) : cart ? (
            /* Empty Cart */
            <div className="flex min-h-[450px] flex-col items-center justify-center rounded-3xl border border-dashed border-gray-300 bg-white px-5 text-center">
              <div className="flex h-20 w-20 items-center justify-center rounded-full bg-violet-50">
                <ShoppingBag size={36} className="text-violet-600" />
              </div>

              <h2 className="mt-6 text-2xl font-bold text-gray-900">
                Your cart is empty
              </h2>

              <p className="mt-3 max-w-sm text-sm leading-6 text-gray-500">
                Looks like you haven&apos;t added any digital products yet.
                Explore our marketplace and find something amazing.
              </p>

              <Link
                href="/products"
                className="mt-7 flex items-center gap-2 rounded-xl bg-violet-600 px-6 py-3 font-semibold text-white transition hover:bg-violet-700"
              >
                <ShoppingCart size={18} />
                Explore Products
              </Link>
            </div>
          ) : null}
        </section>
      </main>

      {/* Clear Cart confirmation */}
      <AlertDialog open={confirmClear} onOpenChange={setConfirmClear}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Clear your cart?</AlertDialogTitle>
            <AlertDialogDescription>
              This removes all {itemCount}{" "}
              {itemCount === 1 ? "product" : "products"} from your shopping
              cart. You can add them again at any time.
            </AlertDialogDescription>
          </AlertDialogHeader>

          <AlertDialogFooter>
            <AlertDialogCancel disabled={clearing}>Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={() => void handleClearCart()}
              disabled={clearing}
              className="bg-red-600 text-white hover:bg-red-700"
            >
              {clearing ? "Clearing..." : "Clear Cart"}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      <Footer />
    </>
  );
}
