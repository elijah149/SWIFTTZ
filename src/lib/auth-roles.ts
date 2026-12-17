import { useCallback, useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/lib/auth";

export type AppRole = "admin" | "staff" | "student";

export function useRoles() {
  const { user, loading: authLoading } = useAuth();
  const [roles, setRoles] = useState<AppRole[]>([]);
  const [loading, setLoading] = useState(true);

  const refresh = useCallback(async () => {
    if (!user) {
      setRoles([]);
      setLoading(false);
      return;
    }
    setLoading(true);
    const { data, error } = await supabase.from("user_roles").select("role").eq("user_id", user.id);
    if (error) {
      console.error("Imeshindwa kupakia majukumu:", error.message);
      setRoles([]);
    } else {
      setRoles((data ?? []).map((r) => r.role as AppRole));
    }
    setLoading(false);
  }, [user]);

  useEffect(() => {
    if (authLoading) return;
    void refresh();
  }, [authLoading, refresh]);

  const hasRole = useCallback((role: AppRole) => roles.includes(role), [roles]);
  const isAdmin = roles.includes("admin");
  const isStaff = roles.includes("staff");
  const isStudent = roles.includes("student");

  // Highest priority dashboard
  const dashboardPath = isAdmin ? "/admin" : isStaff ? "/staff" : "/student-hub";

  return {
    roles,
    loading: authLoading || loading,
    hasRole,
    isAdmin,
    isStaff,
    isStudent,
    dashboardPath,
    refresh,
  };
}
