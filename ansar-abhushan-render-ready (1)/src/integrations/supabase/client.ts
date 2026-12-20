import { createClient } from "@supabase/supabase-js";
import type { Database } from "./types";

const url = import.meta.env["VITE_SUPABASE_URL"]?.trim();
const key = import.meta.env["VITE_SUPABASE_PUBLISHABLE_KEY"]?.trim();
export const hasSupabase = Boolean(url && key);

function createSupabaseClient() {
  if (!url || !key) throw new Error("Supabase is not configured");
  return createClient<Database>(url, key, {
    global: {
      fetch(input, init) {
        const headers = new Headers(init?.headers);
        // Opaque publishable keys belong in apikey. Preserve signed-in user JWTs.
        if (
          key?.startsWith("sb_publishable_") &&
          headers.get("Authorization") === `Bearer ${key}`
        ) {
          headers.delete("Authorization");
        }
        return fetch(input, { ...init, headers });
      },
    },
    auth: {
      persistSession: typeof window !== "undefined",
      autoRefreshToken: typeof window !== "undefined",
      detectSessionInUrl: typeof window !== "undefined",
    },
  });
}

let client: ReturnType<typeof createSupabaseClient> | undefined;

// Defer session detection until a page actually needs the catalogue or staff tools.
export const supabase = new Proxy({} as ReturnType<typeof createSupabaseClient>, {
  get(_, prop) {
    client ??= createSupabaseClient();
    return Reflect.get(client, prop, client);
  },
});
