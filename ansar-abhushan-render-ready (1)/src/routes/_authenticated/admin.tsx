import { createFileRoute, useNavigate, Link } from "@tanstack/react-router";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import { toast } from "sonner";
import { Pencil, Plus, Trash2, LogOut, Images } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { SiteLayout } from "@/components/site/SiteLayout";
import { ProductForm } from "@/components/admin/ProductForm";
import { emptyDraft, type ProductDraft } from "@/lib/product-draft";
import { collections } from "@/lib/catalog";
import { fetchProducts, type DbProduct } from "@/lib/products";

export const Route = createFileRoute("/_authenticated/admin")({
  head: () => ({
    meta: [
      { title: "Product Manager | Ansar Abhushan Kala Kendra" },
      {
        name: "description",
        content:
          "Add and edit jewellery products, specifications and gallery photos for the showroom website.",
      },
      { property: "og:title", content: "Product Manager | Ansar Abhushan Kala Kendra" },
      {
        property: "og:description",
        content: "Manage the jewellery catalogue and product photography.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: AdminPage,
});

function AdminPage() {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const { user } = Route.useRouteContext();
  const [editing, setEditing] = useState<ProductDraft | null>(null);

  const { data: products = [], isLoading } = useQuery({
    queryKey: ["admin-products"],
    queryFn: () => fetchProducts(undefined, true),
  });

  const refresh = () => {
    queryClient.invalidateQueries({ queryKey: ["admin-products"] });
    queryClient.invalidateQueries({ queryKey: ["db-products"] });
    queryClient.invalidateQueries({ queryKey: ["db-product"] });
    setEditing(null);
  };

  const remove = async (product: DbProduct) => {
    if (!window.confirm(`Delete "${product.title}"?`)) return;
    const { error } = await supabase.from("products").delete().eq("id", product.id);
    if (error) {
      toast.error(error.message);
      return;
    }
    if (product.images.length > 0)
      await supabase.storage.from("product-images").remove(product.images);
    toast.success("Product deleted");
    refresh();
  };

  const signOut = async () => {
    await supabase.auth.signOut();
    queryClient.clear();
    navigate({ to: "/auth" });
  };

  return (
    <SiteLayout>
      <section className="mx-auto max-w-6xl px-4 py-16">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="eyebrow">Admin</p>
            <h1 className="mt-3 text-4xl">Product Manager</h1>
            <p className="text-muted-foreground mt-2 text-sm">
              Signed in as {user?.email ?? "staff"} · prices are never shown on the website
            </p>
          </div>
          <div className="flex gap-3">
            <button onClick={() => setEditing(emptyDraft())} className="btn-lux">
              <Plus className="size-4" /> Add product
            </button>
            <Link to="/admin-photos" className="btn-outline-lux">
              <Images className="size-4" /> Bulk photos
            </Link>
            <button onClick={signOut} className="btn-outline-lux">
              <LogOut className="size-4" /> Sign out
            </button>
          </div>
        </div>

        {editing && (
          <div className="mt-10">
            <ProductForm
              key={editing.id ?? "new"}
              initial={editing}
              onSaved={refresh}
              onCancel={() => setEditing(null)}
            />
          </div>
        )}

        <div className="mt-10 space-y-3">
          {isLoading && <p className="text-muted-foreground text-sm">Loading products…</p>}
          {!isLoading && products.length === 0 && (
            <p className="text-muted-foreground text-sm">
              No products yet — add your photoshoot pieces above.
            </p>
          )}
          {products.map((p) => (
            <div
              key={p.id}
              className="card-lux flex flex-wrap items-center justify-between gap-4 p-5"
            >
              <div className="min-w-0">
                <p className="eyebrow">
                  {collections.find((c) => c.slug === p.collection)?.name ?? p.collection} ·{" "}
                  {p.type}
                  {!p.published && " · Hidden"}
                </p>
                <h2 className="mt-1 text-xl">{p.title}</h2>
                <p className="text-muted-foreground mt-1 text-sm">
                  {[p.metal, p.purity, p.weight].filter(Boolean).join(" · ") ||
                    "No specifications yet"}{" "}
                  · {p.images.length} photo{p.images.length === 1 ? "" : "s"}
                </p>
              </div>
              <div className="flex gap-2">
                <button onClick={() => setEditing(p)} className="btn-outline-lux">
                  <Pencil className="size-4" /> Edit
                </button>
                <button
                  onClick={() => remove(p)}
                  aria-label="Delete product"
                  className="border-border rounded-full border p-2.5"
                >
                  <Trash2 className="size-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>
    </SiteLayout>
  );
}
