import { supabase, withSupabaseAuthRetry } from "@/lib/supabaseClient";

export async function isCurrentUserAdmin() {
  const {
    data: { user },
    error: userError,
  } = await withSupabaseAuthRetry(() => supabase.auth.getUser());

  if (userError || !user) {
    return false;
  }

  const { data, error } = await supabase
    .from("user_roles")
    .select("role")
    .eq("user_id", user.id)
    .eq("role", "admin")
    .maybeSingle();

  if (error) {
    return false;
  }

  return !!data;
}
