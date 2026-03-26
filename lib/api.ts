import { Brewery } from "./types";

const API_BASE = process.env.NEXT_PUBLIC_API_URL;

export async function getBreweries(params?: {
  by_city?: string;
  by_state?: string;
  by_type?: string;
  page?: number;
  per_page?: number;
}): Promise<Brewery[]> {
  const searchParams = new URLSearchParams();

  if (params?.by_city) searchParams.set("by_city", params.by_city);
  if (params?.by_state) searchParams.set("by_state", params.by_state);
  if (params?.by_type) searchParams.set("by_type", params.by_type);
  if (params?.page) searchParams.set("page", String(params.page));
  if (params?.per_page) searchParams.set("per_page", String(params.per_page));

  const query = searchParams.toString();
  const url = `${API_BASE}/api/breweries${query ? `?${query}` : ""}`;

  const res = await fetch(url);
  if (!res.ok) throw new Error(`API error: ${res.status}`);
  return res.json();
}

export async function getBreweryById(id: string): Promise<Brewery> {
  const res = await fetch(`${API_BASE}/api/breweries/${id}`);
  if (!res.ok) throw new Error(`API error: ${res.status}`);
  return res.json();
}

export async function getBreweryMeta(): Promise<{ total: number }> {
  const res = await fetch(`${API_BASE}/api/breweries/meta`);
  if (!res.ok) throw new Error(`API error: ${res.status}`);
  return res.json();
}
