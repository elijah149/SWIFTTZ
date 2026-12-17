/**
 * Public Supabase connection details for setup hints. Both values are already
 * shipped to the browser (the project URL and the publishable key), so showing
 * the project ref is safe.
 */
export function supabaseProjectRef(): string | null {
  const fromEnv = import.meta.env["VITE_SUPABASE_PROJECT_ID"];
  if (typeof fromEnv === "string" && fromEnv.trim()) return fromEnv.trim();

  const url = import.meta.env["VITE_SUPABASE_URL"];
  if (typeof url !== "string") return null;
  const match = /^https:\/\/([a-z0-9]+)\.supabase\.co/i.exec(url);
  return match?.[1] ?? null;
}

/** Deep link to the SQL Editor of the exact project the app talks to. */
export function supabaseSqlEditorUrl(): string | null {
  const ref = supabaseProjectRef();
  return ref ? `https://supabase.com/dashboard/project/${ref}/sql/new` : null;
}

/** PostgREST code for a table that does not exist (yet). */
export function isMissingTableMessage(message: string | undefined): boolean {
  if (!message) return false;
  return /PGRST205|42P01|Could not find the table|schema cache/i.test(message);
}
