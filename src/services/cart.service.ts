
import apiRequest, { type ApiResponse } from "@/lib/api";

// ---------------------------------------------------------------------------
// Types (mirror the backend cart.interface.ts — prices always come from the
// server, the client never sends them)
// ---------------------------------------------------------------------------

export interface CartProduct {
  _id: string;
  title: string;
  slug: string;
  thumbnail: string;
  // Regular (pre-discount) price.
  price: number;
  // Discount price when a discount exists.
  discountPrice?: number;
  // Effective price used for totals (discount price when it applies).
  unitPrice: number;
  // False when the product exists but is no longer approved for sale.
  isAvailable: boolean;
}

export interface CartItem {
  _id: string;
  productId: string;
  addedAt: string;
  product: CartProduct;
}

export interface CartSummary {
  items: CartItem[];
  // Number of rows currently stored in the cart.
  itemCount: number;
  // Rows whose product is no longer available (excluded from totals).
  unavailableCount: number;
  subtotal: number;
  total: number;
}

export interface RemoveCartItemResult {
  productId: string;
  removed: boolean;
}

export interface ClearCartResult {
  deletedCount: number;
}

// ---------------------------------------------------------------------------
// Shared cart "version" store
//
// A tiny external store that keeps every cart consumer in sync: after any
// mutation (add / remove / clear) we bump the version, and all subscribers
// (the Navbar badge, the cart page) refetch. This is what makes the Navbar
// count update immediately without prop drilling or context.
// ---------------------------------------------------------------------------

const listeners = new Set<() => void>();
let cartVersion = 0;

export function subscribeCartVersion(listener: () => void): () => void {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export function getCartVersion(): number {
  return cartVersion;
}

export function bumpCartVersion(): void {
  cartVersion += 1;
  listeners.forEach((listener) => listener());
}

// ---------------------------------------------------------------------------
// API (existing backend endpoints only — no new APIs created)
// ---------------------------------------------------------------------------

export const cartService = {
  // GET /api/v1/cart — Buyer only
  getCart() {
    return apiRequest<ApiResponse<CartSummary>>("/api/v1/cart", {
      method: "GET",
    });
  },

  // POST /api/v1/cart — body only carries the product id (server prices it)
  addToCart(productId: string) {
    return apiRequest<ApiResponse<CartItem>>("/api/v1/cart", {
      method: "POST",
      body: JSON.stringify({ productId }),
    });
  },

  // PATCH /api/v1/cart/:productId — re-validates / refreshes a cart row
  updateCartItem(productId: string) {
    return apiRequest<ApiResponse<CartItem>>(`/api/v1/cart/${productId}`, {
      method: "PATCH",
      body: JSON.stringify({}),
    });
  },

  // DELETE /api/v1/cart/:productId — remove a single item
  removeFromCart(productId: string) {
    return apiRequest<ApiResponse<RemoveCartItemResult>>(
      `/api/v1/cart/${productId}`,
      { method: "DELETE" }
    );
  },

  // DELETE /api/v1/cart — clear the entire cart
  clearCart() {
    return apiRequest<ApiResponse<ClearCartResult>>("/api/v1/cart", {
      method: "DELETE",
    });
  },
};
