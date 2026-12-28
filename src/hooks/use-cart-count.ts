"use client";

import { useEffect, useState, useSyncExternalStore } from "react";

import { useSession } from "@/lib/auth-client";
import {
  cartService,
  getCartVersion,
  subscribeCartVersion,
} from "@/services/cart.service";

/**
 * Live shopping-cart item count for the Navbar.
 *
 * - Fetches `GET /api/v1/cart` once a session exists; 401/403 responses
 *   (guests, Sellers, Admins) silently resolve to a count of 0, so no badge
 *   and no error are shown for roles that may not own a cart.
 * - Subscribes to the shared cart-version store, so the count refreshes
 *   immediately after any add / remove / clear anywhere in the app, and it
 *   re-fetches on refresh / login because the session drives the effect.
 */
export function useCartCount(): number {
  const { data: session } = useSession();
  const user = session?.user;

  // Only roles that can own a cart are asked for one. The backend remains
  // the source of truth (it answers 403 for everyone else).
  const canOwnCart =
    Boolean(user) && user?.role !== "Seller" && user?.role !== "Admin";

  const version = useSyncExternalStore(
    subscribeCartVersion,
    getCartVersion,
    getCartVersion
  );

  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!canOwnCart) return;

    let active = true;

    async function loadCartCount() {
      try {
        const response = await cartService.getCart();
        if (active) setCount(response.data.itemCount);
      } catch {
        // 401 / 403 / network issues → simply no badge.
        if (active) setCount(0);
      }
    }

    void loadCartCount();

    return () => {
      active = false;
    };
  }, [canOwnCart, version]);

  return canOwnCart ? count : 0;
}
