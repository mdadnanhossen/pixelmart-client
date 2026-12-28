
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  UserRound,
  Mail,
  Lock,
  Eye,
  EyeOff,
  ArrowRight,
  Sparkles,
  ShieldCheck,
  Store,
  ShoppingBag,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { signUp } from "@/lib/auth-client";
import { getOAuthErrorMessage } from "@/lib/oauth-errors";
import GoogleSignInButton from "@/components/auth/GoogleSignInButton";
import BrandLogo from "@/components/brand/brand-logo";

export default function RegisterPage() {
  const router = useRouter();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [role, setRole] = useState<"Buyer" | "Seller">("Buyer");
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  // OAuth cancellation and callback errors come back as ?error= on the
  // redirect to this page. Read them once, then clean the URL so a refresh
  // does not replay the message.
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const code = params.get("error");

    if (!code) return;

    setErrorMessage(getOAuthErrorMessage(code, params.get("error_description")));
    window.history.replaceState(
      window.history.state,
      "",
      window.location.pathname
    );
  }, []);

  const handleRegister = async (
    e: React.FormEvent<HTMLFormElement>
  ) => {
    e.preventDefault();

    setErrorMessage("");
    setSuccessMessage("");

    const trimmedName = name.trim();
    const trimmedEmail = email.trim().toLowerCase();

    if (trimmedName.length < 2) {
      setErrorMessage("Please enter your full name.");
      return;
    }

    if (password.length < 8) {
      setErrorMessage("Password must be at least 8 characters.");
      return;
    }

    if (password !== confirmPassword) {
      setErrorMessage("Passwords do not match.");
      return;
    }

    setLoading(true);

    try {
      // Better Auth creates a new account with the backend default role.
      const { data, error } = await signUp.email({
        name: trimmedName,
        email: trimmedEmail,
        password,
      });

      if (error) {
        setErrorMessage(
          error.message || "Registration failed. Please try again."
        );
        return;
      }

      if (!data?.user) {
        setErrorMessage(
          "Account creation could not be confirmed. Please try signing in."
        );
        return;
      }

      setSuccessMessage("Your account has been created successfully.");

      // Seller accounts must go through the seller application process.
      if (role === "Seller") {
        router.replace("/become-seller");
      } else {
        router.replace("/dashboard");
      }

      router.refresh();
    } catch (error) {
      console.error("Registration error:", error);
      setErrorMessage(
        error instanceof Error
          ? error.message
          : "Something went wrong. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="grid min-h-screen bg-white lg:grid-cols-2">
      {/* Left Side */}
      <section className="relative hidden overflow-hidden bg-gradient-to-br from-violet-700 via-indigo-700 to-indigo-950 p-12 text-white lg:flex lg:flex-col lg:justify-between xl:p-16">
        <div className="absolute -left-32 top-20 h-80 w-80 rounded-full bg-purple-400/20 blur-3xl" />
        <div className="absolute -bottom-32 -right-20 h-96 w-96 rounded-full bg-blue-400/20 blur-3xl" />

        <Link
          href="/"
          aria-label="PixelMart home"
          className="relative inline-flex"
        >
          <BrandLogo theme="dark" size="lg" />
        </Link>

        <div className="relative max-w-lg">
          <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl border border-white/20 bg-white/10 backdrop-blur">
            <Sparkles size={28} />
          </div>

          <h1 className="text-5xl font-bold leading-tight tracking-tight">
            Your next big idea starts here.
          </h1>

          <p className="mt-6 text-lg leading-8 text-indigo-100">
            Join PixelMart and explore a world of premium digital products,
            creative resources, and endless possibilities.
          </p>

          <div className="mt-10 space-y-5">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/10">
                <ShoppingBag size={20} />
              </div>
              <div>
                <p className="font-semibold">Discover Premium Products</p>
                <p className="text-sm text-indigo-200">
                  Find resources for your next project.
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/10">
                <Store size={20} />
              </div>
              <div>
                <p className="font-semibold">Grow Your Digital Business</p>
                <p className="text-sm text-indigo-200">
                  Share and sell your creative work.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="relative flex items-center gap-2 text-sm text-indigo-200">
          <ShieldCheck size={18} />
          A secure digital marketplace experience
        </div>
      </section>

      {/* Right Side */}
      <section className="flex items-center justify-center px-5 py-12 sm:px-10">
        <div className="w-full max-w-md">
          <div className="mb-8 lg:hidden">
            <Link
              href="/"
              aria-label="PixelMart home"
              className="inline-flex"
            >
              <BrandLogo theme="light" size="lg" />
            </Link>
          </div>

          <div>
            <span className="text-sm font-semibold uppercase tracking-widest text-violet-600">
              Get Started
            </span>

            <h2 className="mt-3 text-3xl font-bold tracking-tight text-gray-950">
              Create your account
            </h2>

            <p className="mt-3 text-sm leading-6 text-gray-500">
              Join PixelMart and start your digital journey today.
            </p>
          </div>

          <form className="mt-8 space-y-5" onSubmit={handleRegister}>
            {/* Full Name */}
            <div>
              <label className="mb-2 block text-sm font-semibold text-gray-700">
                Full Name
              </label>

              <div className="relative">
                <UserRound
                  size={19}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                />

                <Input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Enter your full name"
                  autoComplete="name"
                  required
                  className="h-12 rounded-xl border-gray-200 pl-12 focus-visible:ring-violet-500"
                />
              </div>
            </div>

            {/* Email */}
            <div>
              <label className="mb-2 block text-sm font-semibold text-gray-700">
                Email Address
              </label>

              <div className="relative">
                <Mail
                  size={19}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                />

                <Input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  autoComplete="email"
                  required
                  className="h-12 rounded-xl border-gray-200 pl-12 focus-visible:ring-violet-500"
                />
              </div>
            </div>

            {/* Account Type */}
            <div>
              <label className="mb-3 block text-sm font-semibold text-gray-700">
                Choose Account Type
              </label>

              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  disabled={loading}
                  onClick={() => setRole("Buyer")}
                  aria-pressed={role === "Buyer"}
                  className={`flex items-center justify-center gap-2 rounded-xl border p-3 text-sm font-semibold transition ${
                    role === "Buyer"
                      ? "border-violet-500 bg-violet-50 text-violet-700"
                      : "border-gray-200 text-gray-600 hover:border-violet-300"
                  }`}
                >
                  <ShoppingBag size={18} />
                  Buyer
                </button>

                <button
                  type="button"
                  disabled={loading}
                  onClick={() => setRole("Seller")}
                  aria-pressed={role === "Seller"}
                  className={`flex items-center justify-center gap-2 rounded-xl border p-3 text-sm font-semibold transition ${
                    role === "Seller"
                      ? "border-violet-500 bg-violet-50 text-violet-700"
                      : "border-gray-200 text-gray-600 hover:border-violet-300"
                  }`}
                >
                  <Store size={18} />
                  Seller
                </button>
              </div>

              {role === "Seller" && (
                <p className="mt-2 text-xs leading-5 text-gray-500">
                  You will need to submit a seller application after creating
                  your account. Seller access requires approval.
                </p>
              )}
            </div>

            {/* Password */}
            <div>
              <label className="mb-2 block text-sm font-semibold text-gray-700">
                Password
              </label>

              <div className="relative">
                <Lock
                  size={19}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                />

                <Input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Create a password"
                  autoComplete="new-password"
                  required
                  minLength={8}
                  className="h-12 rounded-xl border-gray-200 pl-12 pr-12 focus-visible:ring-violet-500"
                />

                <button
                  type="button"
                  disabled={loading}
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-700"
                >
                  {showPassword ? <EyeOff size={19} /> : <Eye size={19} />}
                </button>
              </div>
            </div>

            {/* Confirm Password */}
            <div>
              <label className="mb-2 block text-sm font-semibold text-gray-700">
                Confirm Password
              </label>

              <div className="relative">
                <Lock
                  size={19}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                />

                <Input
                  type={showConfirmPassword ? "text" : "password"}
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="Confirm your password"
                  autoComplete="new-password"
                  required
                  minLength={8}
                  className="h-12 rounded-xl border-gray-200 pl-12 pr-12 focus-visible:ring-violet-500"
                />

                <button
                  type="button"
                  disabled={loading}
                  onClick={() =>
                    setShowConfirmPassword(!showConfirmPassword)
                  }
                  aria-label={
                    showConfirmPassword ? "Hide password" : "Show password"
                  }
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-700"
                >
                  {showConfirmPassword ? (
                    <EyeOff size={19} />
                  ) : (
                    <Eye size={19} />
                  )}
                </button>
              </div>
            </div>

            {/* Messages */}
            {errorMessage && (
              <div
                role="alert"
                className="rounded-xl border border-red-200 bg-red-50 p-3 text-sm text-red-600"
              >
                {errorMessage}
              </div>
            )}

            {successMessage && (
              <div
                role="status"
                className="rounded-xl border border-green-200 bg-green-50 p-3 text-sm text-green-700"
              >
                {successMessage}
              </div>
            )}

            {/* Submit */}
            <Button
              type="submit"
              disabled={loading}
              className="h-12 w-full rounded-xl bg-violet-600 text-base font-semibold hover:bg-violet-700 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading ? "Creating Account..." : "Create Account"}
              {!loading && <ArrowRight className="ml-2" size={18} />}
            </Button>
          </form>

          <div className="my-7 flex items-center gap-4">
            <div className="h-px flex-1 bg-gray-200" />
            <span className="text-xs font-medium text-gray-400">
              OR CONTINUE WITH
            </span>
            <div className="h-px flex-1 bg-gray-200" />
          </div>

          <GoogleSignInButton errorPath="/register" />

          <p className="mt-7 text-center text-sm text-gray-600">
            Already have an account?{" "}
            <Link
              href="/login"
              className="font-semibold text-violet-600 hover:text-violet-700"
            >
              Sign in
            </Link>
          </p>

          <p className="mt-8 text-center text-xs text-gray-400">
            © 2026 PixelMart. All rights reserved.
          </p>
        </div>
      </section>
    </main>
  );
}
