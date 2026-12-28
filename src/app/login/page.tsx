
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

import {
  Eye,
  EyeOff,
  Mail,
  Lock,
  ArrowRight,
  ShieldCheck,
  Sparkles,
} from "lucide-react";

import { signIn } from "@/lib/auth-client";
import { getOAuthErrorMessage } from "@/lib/oauth-errors";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import GoogleSignInButton from "@/components/auth/GoogleSignInButton";
import BrandLogo from "@/components/brand/brand-logo";

export default function LoginPage() {

  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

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

  
const handleLogin = async (e: React.FormEvent<HTMLFormElement>) => {
  e.preventDefault();

  setLoading(true);
  setErrorMessage("");

  try {
    const { data, error } = await signIn.email({
      email,
      password,
      rememberMe,
    });

    if (error) {
      setErrorMessage(error.message || "Login failed. Please try again.");
      return;
    }

    if (!data?.user) {
      setErrorMessage("Unable to retrieve your account information.");
      return;
    }

    const user = data.user as typeof data.user & {
      role?: string;
      status?: string;
    };

    if (user.status && user.status !== "active") {
      setErrorMessage("Your account is not active. Please contact support.");
      return;
    }

    // Every role lands on the public homepage after login. Better Auth
    // invalidates its session cache on sign-in, so the Navbar picks up
    // the fresh session and offers the role-based Dashboard link
    // (Admin -> /admin, Seller -> /seller, Buyer -> /dashboard).
    router.push("/");
  } catch (error) {
    console.error("Login error:", error);
    setErrorMessage("Something went wrong. Please try again.");
  } finally {
    setLoading(false);
  }
};


  return (
    <main className="grid min-h-screen bg-white lg:grid-cols-2">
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
            Welcome back to your creative world.
          </h1>

          <p className="mt-6 text-lg leading-8 text-indigo-100">
            Discover premium digital products, explore creative resources,
            and turn your ideas into something extraordinary.
          </p>

          <div className="mt-10 flex items-center gap-3">
            <div className="flex -space-x-3">
              {["A", "S", "D", "M"].map((letter, index) => (
                <div
                  key={index}
                  className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-indigo-700 bg-white/20 text-sm font-bold"
                >
                  {letter}
                </div>
              ))}
            </div>

            <p className="text-sm text-indigo-100">
              Your digital marketplace experience starts here.
            </p>
          </div>
        </div>

        <div className="relative flex items-center gap-2 text-sm text-indigo-200">
          <ShieldCheck size={18} />
          A secure digital marketplace experience
        </div>
      </section>

      <section className="flex items-center justify-center px-5 py-12 sm:px-10">
        <div className="w-full max-w-md">
          <div className="mb-10 lg:hidden">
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
              Welcome Back
            </span>

            <h2 className="mt-3 text-3xl font-bold tracking-tight text-gray-950">
              Sign in to PixelMart
            </h2>

            <p className="mt-3 text-sm leading-6 text-gray-500">
              Enter your credentials to access your account.
            </p>
          </div>

          <form className="mt-9 space-y-6" onSubmit={handleLogin}>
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
                  required
                  className="h-12 rounded-xl border-gray-200 pl-12 focus-visible:ring-violet-500"
                />
              </div>
            </div>

            <div>
              <div className="mb-2 flex items-center justify-between">
                <label className="text-sm font-semibold text-gray-700">
                  Password
                </label>

                <Link
                  href="/forgot-password"
                  className="text-xs font-semibold text-violet-600 hover:text-violet-700"
                >
                  Forgot Password?
                </Link>
              </div>

              <div className="relative">
                <Lock
                  size={19}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                />

                <Input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  required
                  className="h-12 rounded-xl border-gray-200 pl-12 pr-12 focus-visible:ring-violet-500"
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-700"
                >
                  {showPassword ? <EyeOff size={19} /> : <Eye size={19} />}
                </button>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <Checkbox
                id="remember"
                checked={rememberMe}
                onCheckedChange={(checked) => setRememberMe(checked === true)}
              />

              <label
                htmlFor="remember"
                className="cursor-pointer text-sm text-gray-600"
              >
                Remember me
              </label>
            </div>

            {errorMessage && (
              <div className="rounded-xl border border-red-200 bg-red-50 p-3 text-sm text-red-600">
                {errorMessage}
              </div>
            )}

            <Button
              type="submit"
              disabled={loading}
              className="h-12 w-full rounded-xl bg-violet-600 text-base font-semibold hover:bg-violet-700"
            >
              {loading ? "Signing in..." : "Sign In"}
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

          <GoogleSignInButton errorPath="/login" />

          <div className="my-8 flex items-center gap-4">
            <div className="h-px flex-1 bg-gray-200" />
            <span className="text-xs font-medium text-gray-400">
              NEW TO PIXELMART?
            </span>
            <div className="h-px flex-1 bg-gray-200" />
          </div>

          <p className="text-center text-sm text-gray-600">
            Don&apos;t have an account?{" "}
            <Link
              href="/register"
              className="font-semibold text-violet-600 hover:text-violet-700"
            >
              Create an account
            </Link>
          </p>

          <p className="mt-10 text-center text-xs text-gray-400">
            © 2026 PixelMart. All rights reserved.
          </p>
        </div>
      </section>
    </main>
  );
}
