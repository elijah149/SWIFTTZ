import sql from "../../db/admin-and-projects.sql?raw";

/**
 * The full admin/content SQL, bundled as text so the in-app setup notice can
 * offer a copy button. It contains no secrets — only schema, policies and
 * bucket definitions that must be applied in the Supabase SQL Editor.
 */
export const adminSetupSql = sql;
