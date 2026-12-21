export function slugify(name: string) {
  return name.toLowerCase().trim().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 80) || 'project';
}
export function fmtDate(iso?: string | null) {
  if (!iso) return '-';
  const d = new Date(iso);
  return d.toLocaleString();
}
export function cn(...parts: Array<string | false | null | undefined>) { return parts.filter(Boolean).join(' '); }
