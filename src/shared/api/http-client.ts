import { ApiError } from "./problem-details";

type RequestOptions = {
  method?: string;
  body?: unknown;
  accessToken?: string;
  signal?: AbortSignal;
};

const configuredBaseUrl = (import.meta.env.VITE_API_BASE_URL || "http://localhost:5006").trim();

function buildUrl(path: string) {
  const normalizedPath = path.startsWith("/") ? path : `/${path}`;

  if (configuredBaseUrl.startsWith("http://") || configuredBaseUrl.startsWith("https://")) {
    const baseUrl = configuredBaseUrl.endsWith("/") ? configuredBaseUrl : `${configuredBaseUrl}/`;
    return new URL(normalizedPath.slice(1), baseUrl).toString();
  }

  return `${configuredBaseUrl.replace(/\/$/, "")}${normalizedPath}`;
}

export async function requestJson<T>(path: string, options: RequestOptions = {}) {
  const headers = new Headers();
  headers.set("Accept", "application/json");

  if (options.body !== undefined) {
    headers.set("Content-Type", "application/json");
  }

  if (options.accessToken) {
    headers.set("Authorization", `Bearer ${options.accessToken}`);
  }

  const response = await fetch(buildUrl(path), {
    method: options.method ?? "GET",
    headers,
    body: options.body !== undefined ? JSON.stringify(options.body) : undefined,
    signal: options.signal
  });

  const contentType = response.headers.get("content-type") ?? "";
  const hasJsonPayload = contentType.includes("json");
  const payload =
    response.status === 204
      ? null
      : hasJsonPayload
        ? await response.json()
        : await response.text();

  if (!response.ok) {
    throw ApiError.fromResponse(response.status, payload);
  }

  return payload as T;
}
