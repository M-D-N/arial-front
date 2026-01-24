type RequestOptions = {
  query?: Record<string, any>;
  cache?: RequestCache;
  next?: { revalidate?: number; tags?: string[] };
};

function isObject(v: any): v is Record<string, any> {
  return v !== null && typeof v === "object" && !Array.isArray(v);
}

/**
 * Преобразует объект query в URLSearchParams
 * Поддерживает вложенные структуры Strapi:
 * populate[foo][populate][bar][fields]=url
 */
function toSearchParams(query: Record<string, any>): URLSearchParams {
  const params = new URLSearchParams();

  const build = (key: string, value: any) => {
    if (value === undefined || value === null) return;

    if (Array.isArray(value)) {
      value.forEach((v, i) => build(`${key}[${i}]`, v));
      return;
    }

    if (isObject(value)) {
      Object.entries(value).forEach(([k, v]) =>
        build(`${key}[${k}]`, v)
      );
      return;
    }

    params.append(key, String(value));
  };

  Object.entries(query).forEach(([k, v]) => build(k, v));
  return params;
}

const STRAPI_BASE_URL = (process.env.NEXT_PUBLIC_STRAPI_URL ?? "").replace(/\/$/, "");

export async function strapiGet<T = any>(
  path: string,
  options: RequestOptions = {}
): Promise<T> {
  if (!STRAPI_BASE_URL) {
    throw new Error("NEXT_PUBLIC_STRAPI_URL is not set");
  }

  const url = new URL(
    path.startsWith("/")
      ? `${STRAPI_BASE_URL}${path}`
      : `${STRAPI_BASE_URL}/${path}`
  );

  if (options.query) {
    const params = toSearchParams(options.query);
    params.forEach((v, k) => url.searchParams.append(k, v));
  }

  const res = await fetch(url.toString(), {
    headers: {
      Accept: "application/json",
    },
    cache: options.cache,
    next: options.next as any,
  });

  let json: any = null;
  try {
    json = await res.json();
  } catch {
    json = null;
  }

  if (!res.ok) {
    const msg =
      json?.error?.message ||
      `Request failed with status ${res.status}`;

    throw new Error(`[Strapi] ${msg} | ${url.toString()}`);
  }

  return json as T;
}

export { STRAPI_BASE_URL };
