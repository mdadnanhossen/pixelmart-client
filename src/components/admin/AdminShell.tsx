
"use client";

import { useState, type ReactNode } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Activity,
  ExternalLink,
  LayoutDashboard,
  Menu,
  Package,
  Settings,
  Store,
  Tags,
  UserRound,
  Users,
  X,
  type LucideIcon,
} from "lucide-react";

import LogoIcon from "@/components/brand/logo-icon";

interface NavItem {
  label: string;
  href: string;
  icon: LucideIcon;
}

interface NavSection {
  label: string;
  items: NavItem[];
}

/**
 * Every entry points to a page that exists in this app. Features that are
 * not implemented yet (orders, payments, reviews, analytics) are
 * deliberately absent instead of linking to placeholder screens.
 */
const NAV_SECTIONS: NavSection[] = [
  {
    label: "Overview",
    items: [{ label: "Dashboard", href: "/admin", icon: LayoutDashboard }],
  },
  {
    label: "Management",
    items: [
      { label: "Users", href: "/admin/users", icon: Users },
      { label: "Sellers", href: "/admin/sellers", icon: Store },
      { label: "Products", href: "/admin/products", icon: Package },
      { label: "Categories", href: "/admin/categories", icon: Tags },
    ],
  },
  {
    label: "Insights",
    items: [{ label: "Activity", href: "/admin/activity", icon: Activity }],
  },
  {
    label: "System",
    items: [
      { label: "Settings", href: "/admin/settings", icon: Settings },
      { label: "Profile", href: "/admin/profile", icon: UserRound },
    ],
  },
];

const isActiveLink = (pathname: string, href: string): boolean =>
  href === "/admin"
    ? pathname === "/admin"
    : pathname === href || pathname.startsWith(`${href}/`);

/**
 * Clickable PixelMart brand (logo + name). Always navigates to the public
 * homepage `/` and is used by every admin page through the shell layout.
 */
function Brand({
  compact = false,
  className = "",
}: {
  compact?: boolean;
  className?: string;
}) {
  return (
    <Link
      href="/"
      aria-label="PixelMart homepage"
      className={`flex items-center transition hover:bg-violet-50/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-violet-300 ${
        compact ? "gap-2" : "gap-3"
      } ${className}`}
    >
      <LogoIcon
        className={`shrink-0 ${compact ? "h-7 w-7" : "h-10 w-10"}`}
        title=""
      />

      {compact ? (
        <span className="text-sm font-bold text-gray-900">
          PixelMart Admin
        </span>
      ) : (
        <span className="text-left">
          <span className="block text-sm font-bold text-gray-900">
            PixelMart
          </span>
          <span className="block text-xs font-medium text-violet-600">
            Administration
          </span>
        </span>
      )}
    </Link>
  );
}

function NavLinks({
  pathname,
  onNavigate,
}: {
  pathname: string;
  onNavigate?: () => void;
}) {
  return (
    <nav className="flex-1 space-y-6 overflow-y-auto px-4 py-5">
      {NAV_SECTIONS.map((section) => (
        <div key={section.label}>
          <p className="px-3 text-[11px] font-bold uppercase tracking-wider text-gray-400">
            {section.label}
          </p>

          <ul className="mt-2 space-y-1">
            {section.items.map((item) => {
              const Icon = item.icon;
              const active = isActiveLink(pathname, item.href);

              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={onNavigate}
                    className={`flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition ${
                      active
                        ? "bg-violet-600 text-white shadow-sm"
                        : "text-gray-600 hover:bg-violet-50 hover:text-violet-700"
                    }`}
                  >
                    <Icon
                      size={18}
                      className={
                        active ? "text-white" : "shrink-0 text-gray-400"
                      }
                    />
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      ))}
    </nav>
  );
}

function StorefrontLink({ onNavigate }: { onNavigate?: () => void }) {
  return (
    <Link
      href="/"
      onClick={onNavigate}
      className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-gray-500 transition hover:bg-gray-50 hover:text-violet-600"
    >
      <ExternalLink size={17} className="shrink-0 text-gray-400" />
      View Storefront
    </Link>
  );
}

/**
 * Persistent admin layout: fixed sidebar on desktop, collapsible drawer
 * behind a sticky header on mobile. Wraps every page under /admin.
 */
export default function AdminShell({ children }: { children: ReactNode }) {
  const pathname = usePathname() ?? "/admin";
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Desktop sidebar */}
      <aside className="fixed inset-y-0 left-0 z-40 hidden w-64 flex-col border-r border-gray-200 bg-white lg:flex">
        <div className="border-b border-gray-100">
          {/* Entire brand area links to the homepage */}
          <Brand className="w-full px-5 py-5" />
        </div>

        <NavLinks pathname={pathname} />

        <div className="border-t border-gray-100 px-4 py-4">
          <StorefrontLink />
        </div>
      </aside>

      {/* Mobile header */}
      <div className="sticky top-0 z-30 flex h-14 items-center justify-between border-b border-gray-200 bg-white px-4 lg:hidden">
        <button
          type="button"
          onClick={() => setMobileOpen(true)}
          aria-label="Open navigation menu"
          className="rounded-lg p-2 text-gray-500 transition hover:bg-gray-100"
        >
          <Menu size={20} />
        </button>

        <Brand compact className="rounded-lg px-2 py-1" />

        {/* Spacer keeps the brand centered */}
        <div className="h-9 w-9" />
      </div>

      {/* Mobile drawer */}
      {mobileOpen && (
        <>
          <div
            className="fixed inset-0 z-40 bg-black/40 lg:hidden"
            onClick={() => setMobileOpen(false)}
            aria-hidden="true"
          />

          <div className="fixed inset-y-0 left-0 z-50 flex w-64 flex-col border-r border-gray-200 bg-white lg:hidden">
            <div className="flex items-center justify-between border-b border-gray-100 px-5 py-4">
              <Brand />

              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Close navigation menu"
                className="rounded-lg p-2 text-gray-400 transition hover:bg-gray-100"
              >
                <X size={19} />
              </button>
            </div>

            <NavLinks
              pathname={pathname}
              onNavigate={() => setMobileOpen(false)}
            />

            <div className="border-t border-gray-100 px-4 py-4">
              <StorefrontLink onNavigate={() => setMobileOpen(false)} />
            </div>
          </div>
        </>
      )}

      {/* Page content */}
      <div className="lg:pl-64">{children}</div>
    </div>
  );
}
