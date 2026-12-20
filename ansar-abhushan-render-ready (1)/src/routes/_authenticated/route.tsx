import { createFileRoute, Outlet, redirect, useNavigate } from "@tanstack/react-router";
import { useQueryClient } from "@tanstack/react-query";
import { SiteLayout } from "@/components/site/SiteLayout";

export const Route = createFileRoute("/_authenticated")({
  ssr: false,
  beforeLoad: async () => {
    const { hasSupabase, supabase } = await import("@/integrations/supabase/client");
    if (!hasSupabase) throw redirect({ to: "/auth" });
    const { data, error } = await supabase.auth.getUser();
    if (error || !data.user) throw redirect({ to: "/auth" });

    // The database's RLS policies enforce permissions independently of the UI.
    const role = await supabase
      .from("user_roles")
      .select("role")
      .eq("user_id", data.user.id)
      .eq("role", "admin")
      .maybeSingle();
    return { user: data.user, admin: !!role.data, roleError: !!role.error };
  },
  component: StaffGate,
});

function StaffGate() {
  const { admin, roleError, user } = Route.useRouteContext();
  const queryClient = useQueryClient();
  const navigate = useNavigate();
  if (admin) return <Outlet />;
  return (
    <SiteLayout>
      <section className="mx-auto max-w-xl px-4 py-24">
        <h1 className="text-4xl">Staff access</h1>
        <p className="mt-5">
          {roleError
            ? "We could not verify your role. Please contact the site owner."
            : `Ask the site owner to grant admin access to ${user.email ?? "this account"}.`}
        </p>
        <button
          className="btn-outline-lux mt-6"
          onClick={async () => {
            const { supabase } = await import("@/integrations/supabase/client");
            await supabase.auth.signOut();
            queryClient.clear();
            await navigate({ to: "/auth" });
          }}
        >
          Sign out
        </button>
      </section>
    </SiteLayout>
  );
}
