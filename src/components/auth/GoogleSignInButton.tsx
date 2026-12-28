"use client";

import { useState } from "react";
import { Loader2Icon } from "lucide-react";

import { signIn } from "@/lib/auth-client";
import { Button } from "@/components/ui/button";
import { getOAuthErrorMessage } from "@/lib/oauth-errors";

interface GoogleSignInButtonProps {
  /**
   * Path the user returns to when the OAuth round-trip fails. Built from
   * `window.location.origin` at click time so it stays correct on any host.
   */
  errorPath: string;
  className?: string;
}

/**
 * "Continue with Google" button shared by the Login and Registration pages.
 *
 * Uses Better Auth's `signIn.social` (no custom OAuth code): the backend
 * answers with a Google authorization URL and the client navigates there.
 * Absolute callback URLs are required because the OAuth callback runs on the
 * backend origin — a relative path would land the user on :5000 instead of
 * the app.
 */
const GoogleSignInButton = ({ errorPath, className }: GoogleSignInButtonProps) => {
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const handleGoogleSignIn = async () => {
    // Duplicate-click guard: navigation only starts once the backend replies,
    // so the button must stay locked until then.
    if (loading) return;

    setLoading(true);
    setErrorMessage("");

    try {
      const origin = window.location.origin;

      const { error } = await signIn.social({
        provider: "google",
        callbackURL: `${origin}/`,
        newUserCallbackURL: `${origin}/`,
        errorCallbackURL: `${origin}${errorPath}`,
      });

      if (error) {
        const typed = error as { code?: string; message?: string };
        setErrorMessage(getOAuthErrorMessage(typed.code, typed.message));
        setLoading(false);
      }
      // Success: the Better Auth client redirects to Google (and later back
      // to callbackURL), so the loading state stays on until the page leaves.
    } catch (error) {
      console.error("Google sign-in error:", error);
      setErrorMessage("Something went wrong. Please try again.");
      setLoading(false);
    }
  };

  return (
    <div className="space-y-3">
      <Button
        type="button"
        variant="outline"
        onClick={handleGoogleSignIn}
        disabled={loading}
        aria-busy={loading}
        className={`h-12 w-full gap-2.5 rounded-xl border-gray-200 bg-white text-base font-semibold text-gray-900 hover:bg-gray-50 hover:text-gray-900 disabled:cursor-not-allowed disabled:opacity-60 ${className ?? ""}`}
      >
        {loading ? (
          <>
            <Loader2Icon className="size-5 animate-spin" />
            Connecting to Google...
          </>
        ) : (
          <>
            <GoogleIcon className="size-5" />
            Continue with Google
          </>
        )}
      </Button>

      {errorMessage && (
        <div
          role="alert"
          className="rounded-xl border border-red-200 bg-red-50 p-3 text-sm text-red-600"
        >
          {errorMessage}
        </div>
      )}
    </div>
  );
};

/** Official Google "G" mark (multicolor). */
const GoogleIcon = ({ className }: { className?: string }) => (
  <svg
    viewBox="0 0 24 24"
    className={className}
    aria-hidden="true"
    focusable="false"
  >
    <path
      fill="#4285F4"
      d="M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.47c-.29 1.48-1.14 2.73-2.4 3.58v3h3.86c2.26-2.09 3.56-5.17 3.56-8.82z"
    />
    <path
      fill="#34A853"
      d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.86-3c-1.08.72-2.45 1.16-4.07 1.16-3.13 0-5.78-2.11-6.73-4.96H1.29v3.09C3.26 21.3 7.31 24 12 24z"
    />
    <path
      fill="#FBBC05"
      d="M5.27 14.29c-.25-.72-.38-1.49-.38-2.29s.14-1.57.38-2.29V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.98-3.09z"
    />
    <path
      fill="#EA4335"
      d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.98 3.09C6.22 6.86 8.87 4.75 12 4.75z"
    />
  </svg>
);

export default GoogleSignInButton;
