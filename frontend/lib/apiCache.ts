const CACHE_TTL = 5 * 60 * 1000; // 5 min
const cache = new Map<string, { data: unknown; ts: number }>();

function cacheKey(url: string, params?: Record<string, string>): string {
  if (!params) return url;
  const sorted = Object.keys(params)
    .sort()
    .map((k) => `${k}=${params[k]}`)
    .join("&");
  return `${url}?${sorted}`;
}

export function getCached<T>(key: string): T | null {
  const entry = cache.get(key);
  if (!entry || Date.now() - entry.ts > CACHE_TTL) {
    cache.delete(key);
    return null;
  }
  return entry.data as T;
}

export function setCache(key: string, data: unknown): void {
  cache.set(key, { data, ts: Date.now() });
}

export async function cachedFetch<T>(
  url: string,
  params?: Record<string, string>,
  fetcher: () => Promise<T>
): Promise<T> {
  const key = cacheKey(url, params);
  const cached = getCached<T>(key);
  if (cached != null) return cached;
  const data = await fetcher();
  setCache(key, data);
  return data;
}
