export function directusBaseUrl() {
  if (typeof window === "undefined") {
    return process.env.DIRECTUS_INTERNAL_URL || process.env.NEXT_PUBLIC_DIRECTUS_URL || "";
  }

  return process.env.NEXT_PUBLIC_DIRECTUS_URL || "";
}

export async function directusFetch(path, init = {}) {
  const base = directusBaseUrl().replace(/\/$/, "");

  if (!base) {
    throw new Error("Directus URL is not set");
  }

  const headers = new Headers(init.headers || {});
  if (!headers.has("Accept")) {
    headers.set("Accept", "application/json");
  }

  return fetch(`${base}${path.startsWith("/") ? path : `/${path}`}`, {
    ...init,
    headers,
  });
}
