import fs from "node:fs";
import path from "node:path";

export type WorkFile = { path: string; kind: "image" | "video" | "file"; size: number; note?: string };
export type Omitted = { path: string; why: string; size?: number };
export type Folder = { name: string; files: WorkFile[] };

const ROOT = path.join(process.cwd(), "public", "work");
const BASE = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
const IMG = /\.(jpe?g|png|gif|webp)$/i;
const VID = /\.(mp4|webm)$/i;

function walk(dir: string, base = dir): WorkFile[] {
  if (!fs.existsSync(dir)) return [];
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((d) => {
    const p = path.join(dir, d.name);
    if (d.isDirectory()) return walk(p, base);
    if (d.name === "manifest.json" || d.name === "cover.jpg") return [];
    const rel = path.relative(base, p).split(path.sep).join("/");
    const kind = VID.test(d.name) ? "video" : IMG.test(d.name) ? "image" : "file";
    return [{ path: rel, kind, size: fs.statSync(p).size } as WorkFile];
  });
}

/** Files of one project folder under /work, with notes and omissions from its manifest. */
export function readWork(folder: string) {
  const dir = path.join(ROOT, folder);
  let manifest: { files: WorkFile[]; omitted: Omitted[] } = { files: [], omitted: [] };
  const mf = path.join(dir, "manifest.json");
  if (fs.existsSync(mf)) manifest = JSON.parse(fs.readFileSync(mf, "utf8"));
  const notes = new Map(manifest.files.map((f) => [f.path, f.note]));
  let files = walk(dir).map((f) => ({ ...f, note: notes.get(f.path) }));
  // A video's poster frame sits next to it with the same name: not a separate file to list.
  const vids = new Set(files.filter((f) => f.kind === "video").map((f) => f.path.replace(VID, "")));
  files = files.filter((f) => !(f.kind === "image" && /\.jpg$/i.test(f.path) && vids.has(f.path.replace(/\.jpg$/i, ""))));
  files.sort((a, b) => a.path.localeCompare(b.path, "en", { numeric: true }));
  const groups = new Map<string, WorkFile[]>();
  // Page previews rendered from PDFs are shown in the gallery, not listed as submitted files.
  for (const f of files.filter((x) => !/-preview(-\d+)?\.jpg$/i.test(x.path))) {
    const k = f.path.includes("/") ? f.path.slice(0, f.path.lastIndexOf("/")) : "";
    groups.set(k, [...(groups.get(k) ?? []), f]);
  }
  const folders: Folder[] = [...groups].map(([name, fs]) => ({ name, files: fs }));
  const listed = folders.flatMap((g) => g.files);
  const total = listed.reduce((s, f) => s + f.size, 0);
  return { base: `${BASE}/work/${folder}/`, files, folders, omitted: manifest.omitted, total, count: listed.length };
}

export const fileUrl = (base: string, p: string) => base + p.split("/").map(encodeURIComponent).join("/");

export function size(n: number) {
  if (n >= 1e9) return (n / 1e9).toFixed(1) + " GB";
  if (n >= 1e6) return (n / 1e6).toFixed(1) + " MB";
  return Math.max(1, Math.round(n / 1e3)) + " KB";
}

export function ext(p: string) {
  const m = p.match(/\.([a-z0-9]+)$/i);
  return m ? m[1].toUpperCase() : "";
}
