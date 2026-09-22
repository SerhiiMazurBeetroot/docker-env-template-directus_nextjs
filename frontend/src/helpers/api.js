import { directusFetch } from "@/helpers/directus";

export async function getItems(collection, fields = ["*"]) {
  const params = new URLSearchParams();
  for (const field of fields) {
    params.append("fields[]", field);
  }

  const response = await directusFetch(`/items/${collection}?${params.toString()}`, {
    cache: "no-store",
  });

  if (!response.ok) {
    throw new Error(`Directus ${collection} failed: HTTP ${response.status}`);
  }

  const body = await response.json();
  return body.data;
}

export async function getServerHealth() {
  const response = await directusFetch("/server/health", {
    cache: "no-store",
    signal: AbortSignal.timeout(2000),
  });

  if (!response.ok) {
    return `HTTP ${response.status}`;
  }

  const body = await response.json().catch(() => null);
  return body?.status || "ok";
}
