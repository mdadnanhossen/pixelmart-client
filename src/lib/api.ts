
const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL ?? "";

if (!API_BASE_URL) {
  throw new Error("NEXT_PUBLIC_API_URL is not configured.");
}

export interface ApiResponse<T> {
  success: boolean;
  message: string;
  data: T;
}

export class ApiError extends Error {
  status: number;
  errors?: unknown;

  constructor(
    message: string,
    status: number,
    errors?: unknown
  ) {
    super(message);
    this.name = "ApiError";
    this.status = status;
    this.errors = errors;
  }
}

interface ApiRequestOptions extends RequestInit {
  params?: Record<string, string | number | boolean | undefined>;
}

export async function apiRequest<T>(
  endpoint: string,
  options: ApiRequestOptions = {}
): Promise<T> {
  const { params, headers, ...fetchOptions } = options;

  const url = new URL(
    `${API_BASE_URL.replace(/\/$/, "")}/${endpoint.replace(/^\//, "")}`
  );

  if (params) {
    Object.entries(params).forEach(([key, value]) => {
      if (value !== undefined) {
        url.searchParams.set(key, String(value));
      }
    });
  }

  const response = await fetch(url.toString(), {
    ...fetchOptions,
    credentials: "include",
    headers: {
      ...(fetchOptions.body ? { "Content-Type": "application/json" } : {}),
      ...headers,
    },
  });

  const result = await response.json().catch(() => null);

  if (!response.ok) {
    throw new ApiError(
      result?.message || "Something went wrong.",
      response.status,
      result?.errors
    );
  }

  return result as T;
}

type ApiFieldError = { field?: unknown; message?: unknown };

/**
 * Flattens a failed API response into a single user-facing message.
 * Zod validation failures arrive as `errors: [{ field, message }]`.
 */
export function getApiErrorMessage(
  error: unknown,
  fallback = "Something went wrong. Please try again."
): string {
  if (error instanceof ApiError) {
    if (Array.isArray(error.errors)) {
      const messages = (error.errors as ApiFieldError[])
        .map((issue) =>
          typeof issue?.message === "string" ? issue.message : null
        )
        .filter((message): message is string => Boolean(message));

      if (messages.length > 0) return messages.join(" ");
    }
    return error.message || fallback;
  }

  if (error instanceof Error && error.message) return error.message;

  return fallback;
}

/**
 * Maps a failed API response to `{ field: message }` for inline form errors.
 */
export function getApiFieldErrors(error: unknown): Record<string, string> {
  if (!(error instanceof ApiError) || !Array.isArray(error.errors)) {
    return {};
  }

  const fieldErrors: Record<string, string> = {};

  (error.errors as ApiFieldError[]).forEach((issue) => {
    if (
      typeof issue?.field === "string" &&
      typeof issue?.message === "string" &&
      issue.field &&
      !fieldErrors[issue.field]
    ) {
      fieldErrors[issue.field] = issue.message;
    }
  });

  return fieldErrors;
}

export default apiRequest;
