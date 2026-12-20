import { useState } from "react";
import { toast } from "sonner";
import { Trash2, Upload, X } from "lucide-react";
import { z } from "zod";
import { supabase } from "@/integrations/supabase/client";
import { collections } from "@/lib/catalog";
import { useSignedImages } from "@/lib/products";
import type { ProductDraft } from "@/lib/product-draft";

const TYPES = [
  "Necklace",
  "Bangle",
  "Earrings",
  "Chain",
  "Pendant",
  "Ring",
  "Bracelet",
  "Set",
  "Other",
];

const schema = z.object({
  title: z.string().trim().min(2, "Title is required").max(120),
  collection: z.string().trim().min(1, "Choose a collection"),
  type: z.string().trim().min(1).max(60),
  metal: z.string().trim().max(120),
  purity: z.string().trim().max(120),
  diamond: z.string().trim().max(300),
  stone: z.string().trim().max(300),
  weight: z.string().trim().max(60),
  availability: z.string().trim().max(120),
  description: z.string().trim().max(2000),
});

export function ProductForm({
  initial,
  onSaved,
  onCancel,
}: {
  initial: ProductDraft;
  onSaved: () => void;
  onCancel: () => void;
}) {
  const [draft, setDraft] = useState<ProductDraft>(initial);
  const { data: previews = {} } = useSignedImages(draft.images);
  const [busy, setBusy] = useState(false);

  const set = <K extends keyof ProductDraft>(key: K, value: ProductDraft[K]) =>
    setDraft((d) => ({ ...d, [key]: value }));

  const upload = async (files: FileList | null) => {
    if (!files || files.length === 0) return;
    setBusy(true);
    const paths: string[] = [];
    for (const file of Array.from(files)) {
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
        toast.error(error.message);
        continue;
      }
      paths.push(path);
    }
    const next = [...draft.images, ...paths];
    set("images", next);
    setBusy(false);
  };

  const removeImage = async (path: string) => {
    const next = draft.images.filter((p) => p !== path);
    set("images", next);
    if (!initial.images.includes(path))
      await supabase.storage.from("product-images").remove([path]);
  };

  const save = async () => {
    const parsed = schema.safeParse(draft);
    if (!parsed.success) {
      toast.error(parsed.error.issues[0]?.message ?? "Please check the form");
      return;
    }
    setBusy(true);
    const payload = {
      ...parsed.data,
      images: draft.images,
      published: draft.published,
      sort_order: Number(draft.sort_order) || 0,
    };
    const { error } = draft.id
      ? await supabase.from("products").update(payload).eq("id", draft.id)
      : await supabase.from("products").insert(payload);
    setBusy(false);
    if (error) {
      toast.error(error.message);
      return;
    }
    // Do not delete a saved photo until the new gallery has been committed.
    const removed = initial.images.filter((path) => !draft.images.includes(path));
    if (removed.length) await supabase.storage.from("product-images").remove(removed);
    toast.success(draft.id ? "Product updated" : "Product added");
    onSaved();
  };

  const field = (label: string, key: keyof ProductDraft, placeholder = "") => (
    <div>
      <label className="eyebrow">{label}</label>
      <input
        value={String(draft[key] ?? "")}
        placeholder={placeholder}
        onChange={(e) => set(key, e.target.value as ProductDraft[typeof key])}
        className="border-border mt-2 w-full rounded-xl border bg-transparent px-4 py-2.5 text-sm"
      />
    </div>
  );

  return (
    <div className="card-lux space-y-5 p-7">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl">{draft.id ? "Edit product" : "Add product"}</h2>
        <button
          onClick={onCancel}
          aria-label="Close editor"
          className="border-border rounded-full border p-2"
        >
          <X className="size-4" />
        </button>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        {field("Title", "title", "Ratnavali Haar")}
        <div>
          <label className="eyebrow">Collection</label>
          <select
            value={draft.collection}
            onChange={(e) => set("collection", e.target.value)}
            className="border-border mt-2 w-full rounded-xl border bg-transparent px-4 py-2.5 text-sm"
          >
            {collections.map((c) => (
              <option key={c.slug} value={c.slug}>
                {c.name}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className="eyebrow">Type</label>
          <select
            value={draft.type}
            onChange={(e) => set("type", e.target.value)}
            className="border-border mt-2 w-full rounded-xl border bg-transparent px-4 py-2.5 text-sm"
          >
            {TYPES.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
        </div>
        {field("Metal", "metal", "22K Yellow Gold")}
        {field("Purity", "purity", "916 BIS Hallmarked")}
        {field("Diamond details", "diamond", "0.42 ct · VVS · EF")}
        {field("Stone details", "stone", "Ruby & emerald accents")}
        {field("Weight", "weight", "12.40 g")}
        {field("Availability", "availability", "In stock at showroom")}
        <div>
          <label className="eyebrow">Display order</label>
          <input
            type="number"
            value={draft.sort_order}
            onChange={(e) => set("sort_order", Number(e.target.value))}
            className="border-border mt-2 w-full rounded-xl border bg-transparent px-4 py-2.5 text-sm"
          />
        </div>
      </div>

      <div>
        <label className="eyebrow">Description</label>
        <textarea
          value={draft.description}
          rows={4}
          onChange={(e) => set("description", e.target.value)}
          className="border-border mt-2 w-full rounded-xl border bg-transparent px-4 py-2.5 text-sm"
        />
      </div>

      <div>
        <label className="eyebrow">Gallery images</label>
        <div className="mt-3 grid grid-cols-3 gap-3 sm:grid-cols-5">
          {draft.images.map((path) => (
            <div key={path} className="border-border relative overflow-hidden rounded-xl border">
              {previews[path] ? (
                <img
                  src={previews[path]}
                  alt="Product"
                  className="aspect-square w-full object-cover"
                />
              ) : (
                <div className="bg-muted aspect-square w-full" />
              )}
              <button
                onClick={() => removeImage(path)}
                aria-label="Remove image"
                className="glass-panel absolute top-1.5 right-1.5 rounded-full p-1.5"
              >
                <Trash2 className="size-3.5" />
              </button>
            </div>
          ))}
          <label className="border-border hover:border-primary grid aspect-square cursor-pointer place-items-center rounded-xl border border-dashed text-xs">
            <span className="flex flex-col items-center gap-1">
              <Upload className="size-4" /> Upload
            </span>
            <input
              type="file"
              accept="image/*"
              multiple
              className="hidden"
              onChange={(e) => upload(e.target.files)}
            />
          </label>
        </div>
      </div>

      <label className="flex items-center gap-3 text-sm">
        <input
          type="checkbox"
          checked={draft.published}
          onChange={(e) => set("published", e.target.checked)}
          className="accent-primary size-4"
        />
        Show on the website
      </label>

      <div className="flex flex-wrap gap-3">
        <button onClick={save} disabled={busy} className="btn-lux">
          {busy ? "Saving…" : "Save product"}
        </button>
        <button onClick={onCancel} className="btn-outline-lux">
          Cancel
        </button>
      </div>
    </div>
  );
}
