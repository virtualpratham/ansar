import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useMemo, useState } from "react";
import { toast } from "sonner";
import { ArrowLeft, ImagePlus, Trash2, X } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { SiteLayout } from "@/components/site/SiteLayout";
import { collections } from "@/lib/catalog";
import { fetchProducts, signImages, type DbProduct } from "@/lib/products";

export const Route = createFileRoute("/_authenticated/admin-photos")({
  head: () => ({
    meta: [
      { title: "Bulk Photo Upload | Ansar Abhushan Kala Kendra" },
      {
        name: "description",
        content:
          "Upload or replace photoshoot images for many jewellery products at once across all collections.",
      },
      { property: "og:title", content: "Bulk Photo Upload | Ansar Abhushan Kala Kendra" },
      {
        property: "og:description",
        content: "Update product photography for multiple pieces in one pass.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: BulkUploadPage,
});

type Mode = "append" | "replace";

async function uploadFiles(files: File[]) {
  const paths: string[] = [];
  for (const file of files) {
    if (!file.type.startsWith("image/")) continue;
    if (file.size > 10 * 1024 * 1024) {
      toast.error(`${file.name} is larger than 10 MB`);
      continue;
    }
    const ext =
      file.name
        .split(".")
        .pop()
        ?.toLowerCase()
        .replace(/[^a-z0-9]/g, "") || "jpg";
    const path = `${crypto.randomUUID()}.${ext}`;
    const { error } = await supabase.storage.from("product-images").upload(path, file, {
      contentType: file.type,
      upsert: false,
    });
    if (error) {
      toast.error(`${file.name}: ${error.message}`);
      continue;
    }
    paths.push(path);
  }
  return paths;
}

function BulkUploadPage() {
  const queryClient = useQueryClient();
  const [collectionFilter, setCollectionFilter] = useState("all");
  const [mode, setMode] = useState<Mode>("replace");
  const [pending, setPending] = useState<Record<string, File[]>>({});
  const [busy, setBusy] = useState(false);
  const [progress, setProgress] = useState("");

  const { data: products = [], isLoading } = useQuery({
    queryKey: ["admin-products"],
    queryFn: () => fetchProducts(undefined, true),
  });

  const list = useMemo(
    () =>
      collectionFilter === "all"
        ? products
        : products.filter((p) => p.collection === collectionFilter),
    [products, collectionFilter],
  );

  const existingPaths = useMemo(() => list.flatMap((p) => p.images), [list]);
  const { data: signed } = useQuery({
    queryKey: ["signed-images", [...existingPaths].sort().join("|")],
    queryFn: () => signImages(existingPaths),
    enabled: existingPaths.length > 0,
    staleTime: 1000 * 60 * 60,
  });

  const setFiles = (id: string, files: FileList | null) => {
    const picked = files ? Array.from(files).filter((f) => f.type.startsWith("image/")) : [];
    setPending((prev) => {
      const next = { ...prev };
      if (picked.length === 0) delete next[id];
      else next[id] = picked;
      return next;
    });
  };

  const queuedCount = Object.values(pending).reduce((sum, files) => sum + files.length, 0);

  const applyAll = async () => {
    const entries = Object.entries(pending);
    if (entries.length === 0) return;
    setBusy(true);
    let done = 0;
    let failed = 0;

    for (const [id, files] of entries) {
      const product = products.find((p) => p.id === id);
      if (!product) continue;
      setProgress(`Uploading ${product.title} (${done + 1}/${entries.length})…`);
      const paths = await uploadFiles(files);
      if (paths.length === 0) {
        failed += 1;
        continue;
      }
      const images = mode === "replace" ? paths : [...product.images, ...paths];
      const { error } = await supabase.from("products").update({ images }).eq("id", id);
      if (error) {
        toast.error(`${product.title}: ${error.message}`);
        failed += 1;
        continue;
      }
      if (mode === "replace" && product.images.length > 0) {
        await supabase.storage.from("product-images").remove(product.images);
      }
      done += 1;
    }

    setBusy(false);
    setProgress("");
    setPending({});
    queryClient.invalidateQueries({ queryKey: ["admin-products"] });
    queryClient.invalidateQueries({ queryKey: ["db-products"] });
    queryClient.invalidateQueries({ queryKey: ["db-product"] });
    queryClient.invalidateQueries({ queryKey: ["signed-images"] });
    if (done > 0) toast.success(`Updated photos for ${done} product${done === 1 ? "" : "s"}`);
    if (failed > 0) toast.error(`${failed} product${failed === 1 ? "" : "s"} could not be updated`);
  };

  return (
    <SiteLayout>
      <section className="mx-auto max-w-6xl px-4 py-16">
        <Link
          to="/admin"
          className="text-muted-foreground hover:text-primary inline-flex items-center gap-2 text-xs tracking-[0.18em] uppercase"
        >
          <ArrowLeft className="size-4" /> Back to products
        </Link>
        <h1 className="mt-5 text-4xl">Bulk photo upload</h1>
        <p className="text-muted-foreground mt-3 max-w-2xl text-sm">
          Pick photos for as many pieces as you like, then apply them in one go. Replace swaps the
          old photos out completely; add keeps them and appends the new shots.
        </p>

        <div className="glass-panel mt-8 flex flex-wrap items-center justify-between gap-4 rounded-2xl p-4">
          <div className="flex flex-wrap items-center gap-3">
            <label className="eyebrow">Collection</label>
            <select
              value={collectionFilter}
              onChange={(e) => setCollectionFilter(e.target.value)}
              className="border-border rounded-full border bg-transparent px-4 py-2 text-xs tracking-[0.16em] uppercase"
            >
              <option value="all">All collections</option>
              {collections.map((c) => (
                <option key={c.slug} value={c.slug}>
                  {c.name}
                </option>
              ))}
            </select>
          </div>
          <div className="flex gap-2">
            {(["replace", "append"] as Mode[]).map((m) => (
              <button
                key={m}
                onClick={() => setMode(m)}
                className={`rounded-full px-4 py-2 text-xs tracking-[0.16em] uppercase transition-all duration-300 ${
                  mode === m
                    ? "bg-ink text-primary-foreground"
                    : "border-border hover:border-primary border"
                }`}
              >
                {m === "replace" ? "Replace photos" : "Add photos"}
              </button>
            ))}
          </div>
        </div>

        {isLoading && <p className="text-muted-foreground mt-8 text-sm">Loading products…</p>}
        {!isLoading && list.length === 0 && (
          <p className="text-muted-foreground mt-8 text-sm">
            No products in this collection yet — add products first, then upload their photos here.
          </p>
        )}

        <div className="mt-8 space-y-3">
          {list.map((product: DbProduct) => {
            const queued = pending[product.id] ?? [];
            const cover = product.images[0] ? signed?.[product.images[0]] : undefined;
            return (
              <div key={product.id} className="card-lux flex flex-wrap items-center gap-5 p-4">
                <div className="border-border size-20 shrink-0 overflow-hidden rounded-xl border">
                  {cover ? (
                    <img
                      src={cover}
                      alt={product.title}
                      loading="lazy"
                      className="size-full object-cover"
                    />
                  ) : (
                    <div className="bg-muted size-full" />
                  )}
                </div>
                <div className="min-w-0 flex-1">
                  <p className="eyebrow">
                    {collections.find((c) => c.slug === product.collection)?.name ??
                      product.collection}{" "}
                    · {product.type}
                  </p>
                  <h2 className="mt-1 text-xl">{product.title}</h2>
                  <p className="text-muted-foreground mt-1 text-sm">
                    {product.images.length} current photo{product.images.length === 1 ? "" : "s"}
                    {queued.length > 0 &&
                      ` · ${queued.length} selected to ${mode === "replace" ? "replace" : "add"}`}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  {queued.length > 0 && (
                    <button
                      onClick={() => setFiles(product.id, null)}
                      aria-label={`Clear selection for ${product.title}`}
                      className="border-border rounded-full border p-2.5"
                    >
                      <X className="size-4" />
                    </button>
                  )}
                  <label className="btn-outline-lux cursor-pointer">
                    <ImagePlus className="size-4" /> Choose photos
                    <input
                      type="file"
                      accept="image/*"
                      multiple
                      className="hidden"
                      onChange={(e) => setFiles(product.id, e.target.files)}
                    />
                  </label>
                  {product.images.length > 0 && (
                    <button
                      onClick={async () => {
                        if (!window.confirm(`Remove all photos from "${product.title}"?`)) return;
                        const { error } = await supabase
                          .from("products")
                          .update({ images: [] })
                          .eq("id", product.id);
                        if (error) {
                          toast.error(error.message);
                          return;
                        }
                        await supabase.storage.from("product-images").remove(product.images);
                        queryClient.invalidateQueries({ queryKey: ["admin-products"] });
                        toast.success("Photos removed");
                      }}
                      aria-label={`Remove all photos from ${product.title}`}
                      className="border-border rounded-full border p-2.5"
                    >
                      <Trash2 className="size-4" />
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {queuedCount > 0 && (
          <div className="glass-panel sticky bottom-4 mt-8 flex flex-wrap items-center justify-between gap-4 rounded-2xl p-4">
            <p className="text-sm">
              {queuedCount} photo{queuedCount === 1 ? "" : "s"} ready for{" "}
              {Object.keys(pending).length} product
              {Object.keys(pending).length === 1 ? "" : "s"}
              {progress && ` · ${progress}`}
            </p>
            <div className="flex gap-3">
              <button onClick={() => setPending({})} disabled={busy} className="btn-outline-lux">
                Clear all
              </button>
              <button onClick={applyAll} disabled={busy} className="btn-lux">
                {busy ? "Uploading…" : mode === "replace" ? "Replace photos" : "Add photos"}
              </button>
            </div>
          </div>
        )}
      </section>
    </SiteLayout>
  );
}
