"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

import { toast } from "@/components/ui/toast";
import { ApiError, getApiErrorMessage } from "@/lib/api";
import { useSession } from "@/lib/auth-client";
import { bumpCartVersion, cartService } from "@/services/cart.service";

interface AddToCartState {
  // Product id currently being added (drives the button loading state).
  addingId: string | null;
  addToCart: (productId: string, productTitle: string) => Promise<void>;
}

/**
 * Shared Add-to-Cart flow used by product cards and the product details
 * page: session guard (guests are guided to /login), Buyer-only guard,
 * per-product loading state, and a toast for every API outcome
 * (401 / 403 / 404 / 409 / success). On success it bumps the shared cart
 * version so the Navbar badge updates immediately.
 */
export function useAddToCart(): AddToCartState {
  const router = useRouter();
  const { data: session } = useSession();
  const [addingId, setAddingId] = useState<string | null>(null);

  const addToCart = async (productId: string, productTitle: string) => {
    // Ignore clicks while another add is in flight.
    if (addingId) return;

    const user = session?.user;

    if (!user) {
      toast.add({
        type: "warning",
        title: "Sign in required",
        description: "Please sign in as a Buyer to add products to your cart.",
      });
      router.push("/login");
      return;
    }

    if (user.role && user.role !== "Buyer") {
      toast.add({
        type: "error",
        title: "Buyer account required",
        description: "Only Buyer accounts can use the shopping cart.",
      });
      return;
    }

    setAddingId(productId);

    try {
      await cartService.addToCart(productId);
      bumpCartVersion();
      toast.add({
        type: "success",
        title: "Added to cart",
        description: `"${productTitle}" is now in your shopping cart.`,
      });
    } catch (error) {
      if (error instanceof ApiError) {
        if (error.status === 401) {
          toast.add({
            type: "warning",
            title: "Session expired",
            description:
              "Please sign in again as a Buyer to continue shopping.",
          });
          router.push("/login");
          return;
        }

        if (error.status === 403) {
          toast.add({
            type: "error",
            title: "Not allowed",
            description: error.message,
          });
          return;
        }

        if (error.status === 404) {
          toast.add({
            type: "error",
            title: "Product not found",
            description: "This product no longer exists.",
          });
          return;
        }

        if (error.status === 409) {
          toast.add({
            type: "warning",
            title: "Cannot add product",
            description: error.message,
          });
          return;
        }
      }

      toast.add({
        type: "error",
        title: "Could not add to cart",
        description: getApiErrorMessage(error),
      });
    } finally {
      setAddingId(null);
    }
  };

  return { addingId, addToCart };
}
