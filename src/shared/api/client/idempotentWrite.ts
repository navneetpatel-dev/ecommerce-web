import { apiClient } from "./client";
import { ApiError } from "@/shared/types/apiError.types";

export function isUnconfirmedWrite(error: unknown): boolean {
  return (
    !(error instanceof ApiError) ||
    [
      "REQUEST_FAILED",
      "EMPTY_RESPONSE",
      "INVALID_RESPONSE",
      "CREATION_PAYLOAD_CONFLICT",
      "CREATION_IN_PROGRESS",
      "CREATION_COMPLETED",
    ].includes(error.code)
  );
}

/** Retry an interrupted response once. The caller must supply an idempotent operation. */
export async function retryInterruptedWrite<T>(
  write: () => Promise<T>,
): Promise<T> {
  try {
    return await write();
  } catch (error) {
    if (
      !isUnconfirmedWrite(error) ||
      (error instanceof ApiError && error.code === "CREATION_PAYLOAD_CONFLICT")
    )
      throw error;
    return write();
  }
}

function idempotencyHeaders(key?: string): RequestInit {
  return key ? { headers: { "Idempotency-Key": key } } : {};
}

export function postIdempotently<T>(
  path: string,
  body: unknown,
  key?: string,
): Promise<T> {
  const write = () => apiClient.post<T>(path, body, idempotencyHeaders(key));
  return key ? retryInterruptedWrite(write) : apiClient.post<T>(path, body);
}
