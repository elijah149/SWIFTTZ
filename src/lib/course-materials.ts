import { db, type CourseMaterialRow, type MaterialKind } from "@/lib/db";

export const MATERIAL_BUCKET = "course-materials";
export const MAX_MATERIAL_BYTES = 50 * 1024 * 1024;

/** File types admin/staff can upload as course materials. */
export const MATERIAL_ACCEPT = [
  ".pdf",
  ".ppt",
  ".pptx",
  ".odp",
  ".doc",
  ".docx",
  ".odt",
  ".xls",
  ".xlsx",
  ".ods",
  ".csv",
  ".txt",
  ".zip",
  ".ino",
  ".py",
  ".c",
  ".cpp",
  ".h",
  ".pdsprj",
  ".asc",
  ".kicad_pcb",
  ".png",
  ".jpg",
  ".jpeg",
  ".webp",
  ".svg",
  ".mp4",
  ".mp3",
].join(",");

const ext = (name: string) => name.toLowerCase().split(".").pop() ?? "";

export function kindForFile(name: string): MaterialKind {
  const e = ext(name);
  if (e === "pdf") return "pdf";
  if (["ppt", "pptx", "odp", "key"].includes(e)) return "slides";
  return "file";
}

export function titleFromFile(name: string) {
  return name
    .replace(/\.[^.]+$/, "")
    .replace(/[_-]+/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, 120);
}

export function formatBytes(n: number | null | undefined) {
  if (!n) return "";
  if (n < 1024) return `${n} B`;
  if (n < 1024 * 1024) return `${(n / 1024).toFixed(0)} KB`;
  return `${(n / 1024 / 1024).toFixed(1)} MB`;
}

/** Content type for upload; code files the browser doesn't know go as plain text. */
function contentType(file: File) {
  if (file.type) return file.type;
  return ["ino", "py", "c", "cpp", "h", "asc", "txt", "csv"].includes(ext(file.name))
    ? "text/plain"
    : "application/octet-stream";
}

export async function uploadMaterialFile(courseId: string, file: File) {
  if (file.size > MAX_MATERIAL_BYTES) throw new Error("too-large");
  const safe = file.name
    .normalize("NFKD")
    .replace(/[^\w.-]+/g, "-")
    .replace(/-+/g, "-")
    .slice(-80);
  const path = `${courseId}/${crypto.randomUUID()}-${safe}`;
  const { error } = await db.storage
    .from(MATERIAL_BUCKET)
    .upload(path, file, { contentType: contentType(file), upsert: false });
  if (error) throw error;
  return path;
}

export async function removeMaterialFile(path: string | null) {
  if (!path) return;
  await db.storage.from(MATERIAL_BUCKET).remove([path]);
}

export type MaterialWithHref = CourseMaterialRow & { href: string | null };

/**
 * Give every material a link to open: its own url, or a short-lived signed
 * link for an uploaded file (the bucket is private; the signing request is
 * refused for anyone who may not see that material).
 */
export async function withMaterialHrefs(rows: CourseMaterialRow[]): Promise<MaterialWithHref[]> {
  const paths = rows.map((r) => r.file_path).filter((p): p is string => Boolean(p));
  const signed = new Map<string, string>();
  if (paths.length) {
    const { data } = await db.storage
      .from(MATERIAL_BUCKET)
      .createSignedUrls(paths, 60 * 60 * 2, { download: false });
    for (const item of data ?? [])
      if (item.path && item.signedUrl) signed.set(item.path, item.signedUrl);
  }
  return rows.map((r) => ({
    ...r,
    href: r.file_path ? (signed.get(r.file_path) ?? null) : r.url,
  }));
}
