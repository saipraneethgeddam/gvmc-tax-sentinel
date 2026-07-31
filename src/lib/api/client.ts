/**
 * API service layer.
 *
 * Every page talks to the backend through this module. When
 * `VITE_API_BASE_URL` is configured the FastAPI backend (see /backend) is used;
 * otherwise the deterministic mock dataset keeps the UI fully functional so the
 * frontend can be demoed without the backend running.
 */

export const API_BASE_URL = (import.meta.env["VITE_API_BASE_URL"] as string | undefined) ?? "";
export const isLiveApi = Boolean(API_BASE_URL);

export class ApiError extends Error {
  constructor(
    message: string,
    readonly status: number,
  ) {
    super(message);
    this.name = "ApiError";
  }
}

const DEFAULT_TIMEOUT = 15_000;

export async function apiFetch<T>(path: string, init: RequestInit = {}): Promise<T> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), DEFAULT_TIMEOUT);
  try {
    const res = await fetch(`${API_BASE_URL}${path}`, {
      ...init,
      signal: controller.signal,
      headers: {
        "Content-Type": "application/json",
        ...(init.headers ?? {}),
      },
    });
    if (!res.ok) throw new ApiError(`Request failed: ${path}`, res.status);
    return (await res.json()) as T;
  } finally {
    clearTimeout(timer);
  }
}

/** Uses the live API when configured, falling back to mock data otherwise. */
export async function request<T>(path: string, fallback: () => T, init?: RequestInit): Promise<T> {
  if (!isLiveApi) return fallback();
  try {
    return await apiFetch<T>(path, init);
  } catch {
    return fallback();
  }
}
