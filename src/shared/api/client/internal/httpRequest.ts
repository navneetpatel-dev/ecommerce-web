import { getApiSessionAdapter } from "@/shared/api/client/sessionAdapter";
import { ERROR_CODES, ERROR_MESSAGES } from "@/shared/constants/http/errors";
import { BEARER_PREFIX } from "@/shared/constants/http/http";
import { API_TIMEOUT_MS } from "@/shared/constants/timing/timing";
import { CLIENT_API_BASE_URL } from "@/shared/config/appConfig";
import { ApiError } from "@/shared/types/apiError.types";
import { assertSuccess, parseResponseBody, type ApiSuccess } from "./envelope";
import { refreshSessionOrThrow } from "./sessionRefresh";

const BASE_URL = CLIENT_API_BASE_URL;

export type RequestConfig = {
  timeoutMs?: number;
  signal?: AbortSignal;
  isSessionCurrent?: () => boolean;
  /** Prevents infinite 401 → refresh → retry loops. */
  retriedAfter401?: boolean;
};

async function fetchWithTimeout(
  path: string,
  options: RequestInit,
  timeoutMs = API_TIMEOUT_MS,
): Promise<Response> {
  const controller = new AbortController();
  const timeout = setTimeout(
    () =>
      controller.abort(new DOMException("Request timed out", "TimeoutError")),
    timeoutMs,
  );
  const abort = () => controller.abort(options.signal?.reason);
  if (options.signal?.aborted) abort();
  else options.signal?.addEventListener("abort", abort, { once: true });
  try {
    return await fetch(`${BASE_URL}${path}`, {
      ...options,
      cache: "no-store",
      credentials: "include",
      signal: controller.signal,
    });
  } finally {
    clearTimeout(timeout);
    options.signal?.removeEventListener("abort", abort);
  }
}

export async function request<T>(
  path: string,
  options: RequestInit = {},
  config?: RequestConfig,
): Promise<T> {
  if (config?.isSessionCurrent && !config.isSessionCurrent()) {
    throw new DOMException("The signed-in account changed.", "AbortError");
  }
  const token = getApiSessionAdapter().getAccessToken();

  const res = await fetchWithTimeout(
    path,
    {
      ...options,
      signal: config?.signal ?? options.signal,
      headers: {
        "Content-Type": "application/json",
        ...(token ? { Authorization: `${BEARER_PREFIX}${token}` } : {}),
        ...options.headers,
      },
    },
    config?.timeoutMs,
  );

  if (res.status === 401) {
    config?.signal?.throwIfAborted();
    options.signal?.throwIfAborted();
    if (config?.retriedAfter401) {
      throw new ApiError(
        ERROR_CODES.UNAUTHORIZED,
        ERROR_MESSAGES.SESSION_EXPIRED,
      );
    }
    await refreshSessionOrThrow();
    return request<T>(path, options, { ...config, retriedAfter401: true });
  }

  if (res.status === 204 || res.status === 205) {
    return undefined as T;
  }

  const body = await parseResponseBody(res);
  return assertSuccess<T>(body, res.status);
}

export async function requestWithResponse<T>(
  path: string,
  options: RequestInit = {},
  config?: RequestConfig,
): Promise<ApiSuccess<T>> {
  if (config?.isSessionCurrent && !config.isSessionCurrent()) {
    throw new DOMException("The signed-in account changed.", "AbortError");
  }
  const token = getApiSessionAdapter().getAccessToken();

  const res = await fetchWithTimeout(
    path,
    {
      ...options,
      signal: config?.signal ?? options.signal,
      headers: {
        "Content-Type": "application/json",
        ...(token ? { Authorization: `${BEARER_PREFIX}${token}` } : {}),
        ...options.headers,
      },
    },
    config?.timeoutMs,
  );

  if (res.status === 401) {
    config?.signal?.throwIfAborted();
    options.signal?.throwIfAborted();
    if (config?.retriedAfter401) {
      throw new ApiError(
        ERROR_CODES.UNAUTHORIZED,
        ERROR_MESSAGES.SESSION_EXPIRED,
      );
    }
    await refreshSessionOrThrow();
    return requestWithResponse<T>(path, options, {
      ...config,
      retriedAfter401: true,
    });
  }

  const body = await parseResponseBody(res);
  const data = assertSuccess<T>(body, res.status);
  return { success: true, data, meta: (body as ApiSuccess<T>).meta };
}
