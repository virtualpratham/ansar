import { fileURLToPath } from "node:url";
import tailwindcss from "@tailwindcss/vite";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import react from "@vitejs/plugin-react";
import { nitro } from "nitro/vite";
import { defineConfig, loadEnv } from "vite";

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), "VITE_");
  const url = env["VITE_SUPABASE_URL"]?.trim();
  const key = env["VITE_SUPABASE_PUBLISHABLE_KEY"]?.trim();
  if (!url && !key) {
    console.warn("Supabase is unset. Only the built-in catalogue will be available.");
  } else {
    if (!url || !key || !URL.canParse(url) || !/^https?:$/.test(new URL(url).protocol)) {
      throw new Error("Set both VITE_SUPABASE_URL and VITE_SUPABASE_PUBLISHABLE_KEY.");
    }
    if (!key.startsWith("sb_publishable_")) {
      const payload = key.split(".")[1];
      if (!payload || JSON.parse(Buffer.from(payload, "base64url").toString()).role !== "anon") {
        throw new Error("Use a Supabase publishable key or legacy anon JWT only.");
      }
    }
  }
  return {
    resolve: { alias: { "@": fileURLToPath(new URL("./src", import.meta.url)) } },
    plugins: [
      tailwindcss(),
      tanstackStart({ server: { entry: "server" } }),
      nitro({ preset: "node-server" }),
      react(),
    ],
  };
});
