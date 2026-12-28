
/**
 * Better Auth redirects back to `errorCallbackURL` with `?error=<code>` when
 * the OAuth round-trip fails (user cancelled at Google, state mismatch,
 * blocked account, ...). This maps those codes to copy the user can act on.
 */
const OAUTH_ERROR_MESSAGES: Record<string, string> = {
  access_denied: "Google sign-in was cancelled. Please try again.",
  cancelled: "Google sign-in was cancelled. Please try again.",
  state_mismatch: "Your sign-in session expired. Please try again.",
  state_not_found: "Your sign-in session expired. Please try again.",
  no_code: "Google did not return a sign-in code. Please try again.",
  code_not_valid: "Google sign-in could not be verified. Please try again.",
  provider_not_found:
    "Google sign-in is not available right now. Please sign in with your password instead.",
  email_not_found:
    "Your Google account did not share an email address, which PixelMart requires.",
  user_email_not_found:
    "Your Google account did not share an email address, which PixelMart requires.",
  account_not_linked:
    "This email already has a PixelMart account. Please sign in with your password first.",
  ACCOUNT_BLOCKED: "Your account has been blocked. Please contact support.",
  BANNED_USER: "Your account has been blocked. Please contact support.",
  invalid_redirect_uri:
    "Google sign-in is misconfigured. Please contact support.",
  internal_server_error: "Something went wrong. Please try again.",
};

/**
 * Turns an OAuth error code (and its optional description) into a friendly,
 * user-facing message. Unknown codes fall back to a safe generic message so
 * raw provider text is never rendered.
 */
export function getOAuthErrorMessage(
  code?: string | null,
  description?: string | null
): string {
  if (!code) return "";

  const known = OAUTH_ERROR_MESSAGES[code];
  if (known) return known;

  if (description) {
    const text = description.trim().replace(/[.!?]+$/, "");
    if (text) return `${text}. Please try again.`;
  }

  return "Google sign-in failed. Please try again.";
}
