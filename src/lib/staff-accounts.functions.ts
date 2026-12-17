import { createServerFn } from "@tanstack/react-start";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";
import { createStaffSchema } from "./staff-accounts";

export const createStaffAccount = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((d: unknown) => createStaffSchema.parse(d))
  .handler(async ({ data, context }) => {
    const { data: isAdmin, error: roleError } = await context.supabase.rpc("is_admin", {
      _user_id: context.userId,
    });
    if (roleError || !isAdmin) throw new Error("Ni admin pekee anayeweza kuongeza wafanyakazi.");

    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { data: created, error } = await supabaseAdmin.auth.admin.createUser({
      email: data.email,
      password: data.password,
      email_confirm: true,
      user_metadata: { full_name: data.fullName },
    });
    if (error || !created.user) {
      console.error("createStaffAccount", error);
      const msg = error?.message?.toLowerCase().includes("already")
        ? "Barua pepe hii tayari ina akaunti."
        : "Imeshindwa kutengeneza akaunti.";
      return { ok: false as const, error: msg };
    }
    const id = created.user.id;
    await supabaseAdmin
      .from("profiles")
      .upsert({ id, full_name: data.fullName, phone: data.phone || null });
    await supabaseAdmin.from("user_roles").delete().eq("user_id", id).eq("role", "student");
    const { error: insErr } = await supabaseAdmin
      .from("user_roles")
      .upsert({ user_id: id, role: "staff" }, { onConflict: "user_id,role" });
    if (insErr) {
      console.error("createStaffAccount role", insErr);
      return {
        ok: false as const,
        error: "Akaunti imetengenezwa lakini jukumu la mfanyakazi halikuwekwa.",
      };
    }
    return { ok: true as const, email: data.email };
  });
