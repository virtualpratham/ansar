import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { z } from "zod";
import { hasSupabase, supabase } from "@/integrations/supabase/client";
import { SiteLayout } from "@/components/site/SiteLayout";

export const Route = createFileRoute("/auth")({
  head: () => ({
    meta: [
      { title: "Staff Sign In | Ansar Abhushan Kala Kendra" },
      {
        name: "description",
        content:
          "Secure sign in for Ansar Abhushan Kala Kendra staff to manage the jewellery catalogue.",
      },
      { property: "og:title", content: "Staff Sign In | Ansar Abhushan Kala Kendra" },
      {
        property: "og:description",
        content: "Secure staff access to the jewellery catalogue manager.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: AuthPage,
});

const schema = z.object({
  email: z.string().trim().email("Enter a valid email").max(255),
  password: z.string().min(8, "Password must be at least 8 characters").max(72),
});

function AuthPage() {
  const navigate = useNavigate();
  const [mode, setMode] = useState<"signin" | "signup">("signin");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    if (!hasSupabase) return;
    supabase.auth.getSession().then(({ data }) => {
      if (data.session) navigate({ to: "/admin" });
    });
  }, [navigate]);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    const parsed = schema.safeParse({ email, password });
    if (!parsed.success) {
      toast.error(parsed.error.issues[0]?.message ?? "Invalid details");
      return;
    }
    setBusy(true);
    const fn =
      mode === "signin"
        ? supabase.auth.signInWithPassword(parsed.data)
        : supabase.auth.signUp({
            ...parsed.data,
            options: { emailRedirectTo: `${window.location.origin}/admin` },
          });
    const { data, error } = await fn;
    setBusy(false);
    if (error) {
      toast.error(error.message);
      return;
    }
    if (!data.session) {
      toast.success("Check your email to confirm your account, then sign in.");
      setMode("signin");
      return;
    }
    toast.success(mode === "signin" ? "Signed in" : "Account created");
    navigate({ to: "/admin" });
  };

  const google = async () => {
    setBusy(true);
    const { error } = await supabase.auth.signInWithOAuth({
      provider: "google",
      options: { redirectTo: `${window.location.origin}/auth` },
    });
    if (error) {
      setBusy(false);
      toast.error(error.message);
    }
  };

  if (!hasSupabase) {
    return (
      <SiteLayout>
        <section className="mx-auto max-w-md px-4 py-24 text-center">
          <h1 className="text-4xl">Staff sign-in unavailable</h1>
          <p className="mt-5">The site owner needs to connect Supabase to enable staff access.</p>
        </section>
      </SiteLayout>
    );
  }

  return (
    <SiteLayout>
      <section className="mx-auto max-w-md px-4 py-24">
        <p className="eyebrow text-center">Staff Access</p>
        <h1 className="mt-3 text-center text-4xl">Catalogue Manager</h1>
        <form onSubmit={submit} className="card-lux mt-10 space-y-4 p-7">
          <div>
            <label className="eyebrow" htmlFor="email">
              Email
            </label>
            <input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              maxLength={255}
              className="border-border mt-2 w-full rounded-xl border bg-transparent px-4 py-2.5"
            />
          </div>
          <div>
            <label className="eyebrow" htmlFor="password">
              Password
            </label>
            <input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              maxLength={72}
              className="border-border mt-2 w-full rounded-xl border bg-transparent px-4 py-2.5"
            />
          </div>
          <button type="submit" disabled={busy} className="btn-lux w-full justify-center">
            {mode === "signin" ? "Sign In" : "Create Account"}
          </button>
          <button
            type="button"
            onClick={google}
            disabled={busy}
            className="btn-outline-lux w-full justify-center"
          >
            Continue with Google
          </button>
          <button
            type="button"
            onClick={() => setMode(mode === "signin" ? "signup" : "signin")}
            className="text-muted-foreground hover:text-primary w-full text-xs tracking-[0.16em] uppercase"
          >
            {mode === "signin" ? "Need an account? Sign up" : "Already have an account? Sign in"}
          </button>
        </form>
      </section>
    </SiteLayout>
  );
}
