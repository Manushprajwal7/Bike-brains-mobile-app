export type HttpMethod = "GET" | "POST" | "PUT" | "PATCH" | "DELETE";

export type ApiOptions = {
  baseUrl?: string;
  retries?: number;
  timeoutMs?: number;
  headers?: Record<string, string>;
};

const DEFAULTS: Required<ApiOptions> = {
  baseUrl: "https://example.api",
  retries: 2,
  timeoutMs: 12000,
  headers: { "Content-Type": "application/json" },
};

export class ApiClient {
  private opts: Required<ApiOptions>;
  constructor(opts?: ApiOptions) {
    this.opts = { ...DEFAULTS, ...(opts || {}) };
  }

  async request<T>(
    path: string,
    method: HttpMethod = "GET",
    body?: any
  ): Promise<T> {
    const url = this.opts.baseUrl + path;
    let attempt = 0;
    let lastError: any = null;
    while (attempt <= this.opts.retries) {
      try {
        const AC: any = (globalThis as any).AbortController;
        const controller = AC ? new AC() : null;
        const timer = controller
          ? setTimeout(() => controller.abort(), this.opts.timeoutMs)
          : null;
        const res = await (globalThis.fetch as typeof fetch)(url, {
          method,
          headers: this.opts.headers,
          body: body ? JSON.stringify(body) : undefined,
          signal: controller ? controller.signal : undefined,
        });
        if (timer) clearTimeout(timer as any);
        if (!res.ok) {
          const text = await res.text();
          throw new Error(`HTTP ${res.status}: ${text}`);
        }
        const contentType = res.headers.get("content-type") || "";
        if (contentType.includes("application/json")) {
          return (await res.json()) as T;
        }
        // @ts-ignore
        return (await res.text()) as T;
      } catch (e) {
        lastError = e;
        attempt++;
        if (attempt > this.opts.retries) break;
        await new Promise((r) => setTimeout(r, 300 * attempt));
      }
    }
    throw lastError;
  }

  get<T>(path: string) {
    return this.request<T>(path, "GET");
  }
  post<T>(path: string, body: any) {
    return this.request<T>(path, "POST", body);
  }
  put<T>(path: string, body: any) {
    return this.request<T>(path, "PUT", body);
  }
  patch<T>(path: string, body: any) {
    return this.request<T>(path, "PATCH", body);
  }
  delete<T>(path: string) {
    return this.request<T>(path, "DELETE");
  }
}

export const api = new ApiClient();
