import { useQuery } from "@tanstack/react-query";
import { hasSupabase, supabase } from "@/integrations/supabase/client";

export type DbProduct = {
  id: string;
  title: string;
  collection: string;
  type: string;
  metal: string;
  purity: string;
  diamond: string;
  stone: string;
  weight: string;
  availability: string;
  description: string;
  images: string[];
  published: boolean;
  sort_order: number;
};

const SIGNED_URL_TTL = 60 * 60 * 24 * 7;

export async function fetchProducts(collection?: string, includeDrafts = false) {
  let query = supabase
    .from("products")
    .select("*")
    .order("sort_order", { ascending: true })
    .order("created_at", { ascending: false });
  if (!includeDrafts) query = query.eq("published", true);
  if (collection) query = query.eq("collection", collection);
  const { data, error } = await query;
  if (error) throw error;
  return (data ?? []) as DbProduct[];
}

export async function fetchProduct(id: string) {
  const { data, error } = await supabase
    .from("products")
    .select("*")
    .eq("id", id)
    .eq("published", true)
    .maybeSingle();
  if (error) throw error;
  return (data as DbProduct | null) ?? null;
}

export async function signImages(paths: string[]) {
  if (paths.length === 0) return {} as Record<string, string>;
  const { data, error } = await supabase.storage
    .from("product-images")
    .createSignedUrls(paths, SIGNED_URL_TTL);
  if (error) throw error;
  const map: Record<string, string> = {};
  for (const item of data ?? []) {
    if (item.path && item.signedUrl) map[item.path] = item.signedUrl;
  }
  return map;
}

export function useSignedImages(paths: string[]) {
  const key = [...paths].sort().join("|");
  return useQuery({
    queryKey: ["signed-images", key],
    queryFn: () => signImages(paths),
    enabled: paths.length > 0,
    staleTime: 1000 * 60 * 60,
  });
}

export function useDbProducts(collection?: string) {
  return useQuery({
    queryKey: ["db-products", collection ?? "all"],
    queryFn: () => fetchProducts(collection),
    enabled: hasSupabase,
  });
}

export function useDbProduct(id: string) {
  return useQuery({
    queryKey: ["db-product", id],
    queryFn: () => fetchProduct(id),
    enabled: hasSupabase && isUuid(id),
  });
}

export function isUuid(value: string) {
  return /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(value);
}
