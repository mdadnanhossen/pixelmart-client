
import Link from "next/link";
import {
  Globe,
  MessageCircle,
  Users,
  ArrowRight,
  Mail,
} from "lucide-react";
import CopyrightYear from "@/components/layout/copyright-year";
import BrandLogo from "@/components/brand/brand-logo";

const Footer = () => {
  const socialIcons = [
    { Icon: Globe, label: "Website" },
    { Icon: MessageCircle, label: "Community" },
    { Icon: Users, label: "Social Community" },
  ];

  return (
    <footer className="border-t border-gray-200 bg-gray-950 text-white">
      <div className="mx-auto max-w-7xl px-5 py-16 lg:px-8">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">

          {/* Brand */}
          <div>
            <Link
              href="/"
              aria-label="PixelMart home"
              className="inline-flex"
            >
              <BrandLogo theme="dark" size="lg" />
            </Link>

            <p className="mt-5 max-w-xs text-sm leading-7 text-gray-400">
              Your destination for premium digital products.
              Discover creative resources and bring your ideas to life.
            </p>

            <div className="mt-6 flex gap-3">
              {socialIcons.map(({ Icon, label }) => (
                <a
                  key={label}
                  href="#"
                  aria-label={label}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-gray-800 text-gray-400 transition hover:border-violet-500 hover:bg-violet-600 hover:text-white"
                >
                  <Icon size={17} />
                </a>
              ))}
            </div>
          </div>

          {/* Marketplace */}
          <div>
            <h3 className="font-semibold">Marketplace</h3>

            <ul className="mt-6 space-y-4 text-sm text-gray-400">
              <li>
                <Link href="/products" className="hover:text-violet-400">
                  Explore Products
                </Link>
              </li>
              <li>
                <Link href="/categories" className="hover:text-violet-400">
                  Categories
                </Link>
              </li>
              <li>
                <Link href="/products" className="hover:text-violet-400">
                  Featured Products
                </Link>
              </li>
              <li>
                <Link href="/register" className="hover:text-violet-400">
                  Become a Seller
                </Link>
              </li>
            </ul>
          </div>

          {/* Account */}
          <div>
            <h3 className="font-semibold">Your Account</h3>

            <ul className="mt-6 space-y-4 text-sm text-gray-400">
              <li>
                <Link href="/login" className="hover:text-violet-400">
                  Sign In
                </Link>
              </li>
              <li>
                <Link href="/register" className="hover:text-violet-400">
                  Create Account
                </Link>
              </li>
              <li>
                <Link href="/dashboard" className="hover:text-violet-400">
                  Buyer Dashboard
                </Link>
              </li>
              <li>
                <Link href="/seller" className="hover:text-violet-400">
                  Seller Dashboard
                </Link>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="font-semibold">Stay Updated</h3>

            <p className="mt-5 text-sm leading-7 text-gray-400">
              Get updates about new products and creative resources.
            </p>

            <div className="mt-5 flex items-center gap-2 rounded-xl border border-gray-800 bg-gray-900 p-2">
              <Mail className="ml-2 shrink-0 text-gray-500" size={18} />

              <input
                type="email"
                placeholder="Your email address"
                aria-label="Your email address"
                className="min-w-0 flex-1 bg-transparent px-2 py-2 text-sm text-white outline-none placeholder:text-gray-600"
              />

              <button
                type="button"
                aria-label="Subscribe to newsletter"
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-violet-600 text-white transition hover:bg-violet-700"
              >
                <ArrowRight size={18} />
              </button>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-16 flex flex-col justify-between gap-5 border-t border-gray-800 pt-8 text-sm text-gray-500 md:flex-row">
          <p>
            © <CopyrightYear /> PixelMart. All rights reserved.
          </p>

          <div className="flex flex-wrap gap-6">
            <Link href="/privacy" className="hover:text-white">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-white">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
