
"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Search,
  ShoppingBag,
  Menu,
  X,
  LogOut,
  LayoutDashboard,
  UserRound,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { authClient, useSession } from "@/lib/auth-client";
import { useCartCount } from "@/hooks/use-cart-count";
import BrandLogo from "@/components/brand/brand-logo";

const Navbar = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [loggingOut, setLoggingOut] = useState(false);

  const router = useRouter();
  const { data: session, isPending } = useSession();
  const cartCount = useCartCount();

  const user = session?.user;

  const closeMenu = () => setMobileMenuOpen(false);

  // Badge shown on the cart icon / menu entry (99+ caps very large carts).
  const cartBadge = cartCount > 0 ? (cartCount > 99 ? "99+" : cartCount) : null;

  const dashboardPath =
    user?.role === "Admin"
      ? "/admin"
      : user?.role === "Seller"
        ? "/seller"
        : "/dashboard";

  const handleLogout = async () => {
    try {
      setLoggingOut(true);

      const { error } = await authClient.signOut();

      if (error) {
        console.error("Logout failed:", error);
        return;
      }

      closeMenu();
      router.replace("/login");
      router.refresh();
    } catch (error) {
      console.error("Logout error:", error);
    } finally {
      setLoggingOut(false);
    }
  };

  return (
    <header className="sticky top-0 z-50 border-b bg-white/90 backdrop-blur-xl">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 lg:px-8">

        {/* Logo */}
        <Link
          href="/"
          onClick={closeMenu}
          aria-label="PixelMart home"
          className="flex items-center"
        >
          <BrandLogo theme="light" size="md" />
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-8 text-sm font-medium text-gray-600 md:flex">
          <Link href="/" className="text-violet-600">
            Home
          </Link>

          <Link href="/products" className="hover:text-violet-600">
            Explore
          </Link>

          <Link href="/categories" className="hover:text-violet-600">
            Categories
          </Link>
        </nav>

        {/* Desktop Actions */}
        <div className="hidden items-center gap-3 md:flex">
          <Link href="/products">
            <Button variant="ghost" size="icon" aria-label="Search products">
              <Search className="h-5 w-5" />
            </Button>
          </Link>

          <Link
            href="/cart"
            aria-label={`Shopping cart, ${cartCount} ${cartCount === 1 ? "item" : "items"}`}
            className="relative"
          >
            <Button variant="ghost" size="icon">
              <ShoppingBag className="h-5 w-5" />
              {cartBadge !== null && (
                <span
                  aria-hidden="true"
                  className="absolute -right-1.5 -top-1.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-violet-600 px-1 text-[10px] font-bold leading-none text-white"
                >
                  {cartBadge}
                </span>
              )}
            </Button>
          </Link>

          {isPending ? (
            <div className="h-9 w-32 animate-pulse rounded-full bg-gray-100" />
          ) : user ? (
            <>
              <div className="flex items-center gap-2 rounded-full border px-3 py-2">
                <UserRound className="h-4 w-4 text-violet-600" />
                <span className="max-w-28 truncate text-sm font-medium text-gray-700">
                  {user.name}
                </span>
              </div>

              <Link href={dashboardPath}>
                <Button variant="outline" className="rounded-full">
                  <LayoutDashboard className="mr-2 h-4 w-4" />
                  Dashboard
                </Button>
              </Link>

              <Button
                variant="outline"
                className="rounded-full text-red-600 hover:bg-red-50 hover:text-red-700"
                onClick={handleLogout}
                disabled={loggingOut}
              >
                <LogOut className="mr-2 h-4 w-4" />
                {loggingOut ? "Logging out..." : "Logout"}
              </Button>
            </>
          ) : (
            <>
              <Link href="/login">
                <Button variant="outline" className="rounded-full">
                  Sign in
                </Button>
              </Link>

              <Link href="/register">
                <Button className="rounded-full bg-violet-600 hover:bg-violet-700">
                  Get Started
                </Button>
              </Link>
            </>
          )}
        </div>

        {/* Mobile Actions: cart + menu */}
        <div className="flex items-center gap-1 md:hidden">
          <Link
            href="/cart"
            onClick={closeMenu}
            aria-label={`Shopping cart, ${cartCount} ${cartCount === 1 ? "item" : "items"}`}
            className="relative"
          >
            <Button variant="ghost" size="icon">
              <ShoppingBag className="h-5 w-5" />
              {cartBadge !== null && (
                <span
                  aria-hidden="true"
                  className="absolute -right-1 -top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-violet-600 px-1 text-[10px] font-bold leading-none text-white"
                >
                  {cartBadge}
                </span>
              )}
            </Button>
          </Link>

          <Button
            variant="ghost"
            size="icon"
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileMenuOpen}
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? (
              <X className="h-5 w-5" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
          </Button>
        </div>
      </div>

      {/* Mobile Navigation */}
      {mobileMenuOpen && (
        <div className="border-t bg-white px-5 py-5 shadow-lg md:hidden">
          <nav className="flex flex-col gap-4 text-sm font-medium text-gray-700">
            <Link href="/" onClick={closeMenu}>
              Home
            </Link>

            <Link href="/products" onClick={closeMenu}>
              Explore Products
            </Link>

            <Link href="/categories" onClick={closeMenu}>
              Categories
            </Link>

            <Link
              href="/cart"
              onClick={closeMenu}
              className="flex items-center justify-between"
            >
              Shopping Cart
              {cartBadge !== null && (
                <span className="rounded-full bg-violet-600 px-2 py-0.5 text-xs font-bold text-white">
                  {cartBadge}
                </span>
              )}
            </Link>
          </nav>

          <div className="mt-6 flex flex-col gap-3 border-t pt-5">
            {isPending ? (
              <div className="h-10 animate-pulse rounded-full bg-gray-100" />
            ) : user ? (
              <>
                <div className="flex items-center gap-2 rounded-lg bg-violet-50 p-3">
                  <UserRound className="h-5 w-5 text-violet-600" />
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold text-gray-900">
                      {user.name}
                    </p>
                    <p className="text-xs text-gray-500">
                      {user.role || "Buyer"}
                    </p>
                  </div>
                </div>

                <Link href={dashboardPath} onClick={closeMenu}>
                  <Button variant="outline" className="w-full rounded-full">
                    <LayoutDashboard className="mr-2 h-4 w-4" />
                    Dashboard
                  </Button>
                </Link>

                <Button
                  variant="outline"
                  className="w-full rounded-full text-red-600 hover:bg-red-50"
                  onClick={handleLogout}
                  disabled={loggingOut}
                >
                  <LogOut className="mr-2 h-4 w-4" />
                  {loggingOut ? "Logging out..." : "Logout"}
                </Button>
              </>
            ) : (
              <>
                <Link href="/login" onClick={closeMenu}>
                  <Button variant="outline" className="w-full rounded-full">
                    Sign in
                  </Button>
                </Link>

                <Link href="/register" onClick={closeMenu}>
                  <Button className="w-full rounded-full bg-violet-600 hover:bg-violet-700">
                    Get Started
                  </Button>
                </Link>
              </>
            )}
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
