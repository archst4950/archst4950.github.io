import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { shortName } from "@/content/teaching";
import { course, pages, u, MAIN } from "@/lib/site";
import { readWork, fileUrl, size, ext } from "@/lib/work";

export function generateStaticParams() {
  return pages.map((w) => ({ work: w.slug! }));
}

function find(work: string) {
  const c = course;
  const list = pages;
  const i = list.findIndex((w) => w.slug === work);
  return i >= 0 ? { c, w: list[i], prev: list[i - 1], next: list[i + 1] } : null;
}

export async function generateMetadata({ params }: { params: Promise<{ work: string }> }): Promise<Metadata> {
  const { work } = await params;
  const f = find(work);
  return f ? { title: f.w.project.split(":")[0], description: f.w.desc, openGraph: { images: f.w.cover ? [u(f.w.cover)] : [] } } : {};
}

// Folder names like "04_Figures" or "pod_pictures" read as "Figures", "Pod pictures".
const label = (n: string) =>
  n.split("/").map((p) => p.replace(/^\d+[_-]/, "").replace(/[_-]+/g, " ").replace(/^./, (x) => x.toUpperCase())).join(" / ") || "Main folder";

// "final_video/final_video.mp4" -> "Final video"; "process/IMG_1127.mp4" -> "Process · IMG_1127"
const cap = (p: string) => {
  const parts = p.replace(/\.[^.]+$/, "").split("/");
  const name = parts.pop()!;
  const dir = label(parts.join("/"));
  return label(name).toLowerCase() === dir.toLowerCase() ? dir : parts.length ? `${dir} · ${name}` : name;
};

// Show figures and photos first, data and source images last.
const rank = (p: string) => (/cover/i.test(p) ? 0 : /05_poster|preview/i.test(p) ? 1 : /figure|pod_pictures|pages/i.test(p) ? 2 : /assembly|process/i.test(p) ? 3 : /dashboard|screenshot/i.test(p) ? 4 : 5);

export default async function Page({ params }: { params: Promise<{ work: string }> }) {
  const { work } = await params;
  const f = find(work);
  if (!f || !f.w.folder) notFound();
  const { c, w, prev, next } = f;
  const d = readWork(w.folder!);
  const images = d.files.filter((x) => x.kind === "image").sort((a, b) => rank(a.path) - rank(b.path) || a.path.localeCompare(b.path, "en", { numeric: true }));
  const videos = d.files.filter((x) => x.kind === "video").sort((a, b) => (/final/i.test(b.path) ? 1 : 0) - (/final/i.test(a.path) ? 1 : 0));
  const docs = d.files.filter((x) => x.kind === "file" && /\.pdf$/i.test(x.path));
  const li = Math.max(0, images.findIndex((x) => x.path === w.lead));
  const keyDocs = docs.filter((x) => /poster|report|paper|docs|submission|board/i.test(x.path));
  const lead = images.slice(li, li + 1);
  const rest = images.filter((_, k) => k !== li);
  return (
    <>
      <div className="crumb"><Link href="/">Fall 2026</Link> / <Link href={w.group === "Pocket Sensor Pod" ? "/#sensor-pod" : "/#card-holder"}>{w.group === "Pocket Sensor Pod" ? "Pocket Sensor Pod" : "Card Holder"}</Link> / <b>{shortName(w)}</b></div>
      <div className="entry course">
        <article>
          <h1>{w.project}</h1>
          <p className="meta">{c.code}, {c.title}, {w.term}{w.group ? `, ${w.group}` : ""}</p>
          <p className="authors">{w.students}</p>
          {w.desc && <p>{w.desc}</p>}
          {!w.desc && w.group && c.groupNotes?.[w.group] && <p>{c.groupNotes[w.group]}</p>}
          {w.award && <p className="award">{w.award}</p>}

          {lead.map((x) => (
            <figure key={x.path}><a href={fileUrl(d.base, x.path)} target="_blank" rel="noopener"><img src={fileUrl(d.base, x.path)} alt={`${w.project.split(":")[0]}, ${label(x.path.replace(/\.[^.]+$/, ""))}`} /></a></figure>
          ))}

          {videos.length > 0 && <h2>Videos</h2>}
          {videos.map((v) => (
            <figure key={v.path}>
              <video className="mv" src={fileUrl(d.base, v.path)} poster={fileUrl(d.base, v.path.replace(/\.mp4$/i, ".jpg"))} controls preload="none" playsInline />
              <figcaption>{v.note ?? cap(v.path)}</figcaption>
            </figure>
          ))}

          {rest.length > 0 && <h2>Figures and photos</h2>}
          <div className="gal">
            {rest.map((x) => (
              <a key={x.path} href={fileUrl(d.base, x.path)} target="_blank" rel="noopener" title={x.path}>
                <img src={fileUrl(d.base, x.path)} alt={label(x.path.replace(/\.[^.]+$/, ""))} loading="lazy" />
              </a>
            ))}
          </div>

          <h2 id="files">Files</h2>
          <p className="note">Everything that was submitted, in its folders. Images were resized and videos compressed for the web; documents are converted to PDF next to the originals. {d.count} files, {size(d.total)}.</p>
          {d.folders.map((g) => (
            <details className="term folder" key={g.name} open={d.folders.length <= 3 || /poster|report|docs|cover/i.test(g.name)}>
              <summary>{label(g.name)}<span>{g.files.length} {g.files.length === 1 ? "file" : "files"}</span></summary>
              <table className="tbl files">
                <tbody>
                  {g.files.map((x) => (
                    <tr key={x.path}>
                      <td><a className="lnk" href={fileUrl(d.base, x.path)} target="_blank" rel="noopener" download={x.kind === "file" && !/\.pdf$/i.test(x.path) ? "" : undefined}>{x.path.split("/").pop()}</a>{x.note && <span className="desc">{x.note}</span>}</td>
                      <td className="n">{ext(x.path)}</td>
                      <td className="n">{size(x.size)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </details>
          ))}
          {d.omitted.length > 0 && (
            <p className="note">Not on the website: {d.omitted.map((o) => `${o.path.split("/").pop()} (${o.why}${o.size ? `, ${size(o.size)}` : ""})`).join("; ")}.</p>
          )}
        </article>
        <aside className="info" aria-label="Project information">
          <h4>Course</h4><ul><li><Link href="/">{c.code}</Link></li><li>{c.title}</li></ul>
          <h4>Term</h4><ul><li>{w.term}</li></ul>
          <h4>{w.students.includes(",") ? "Students" : "Student"}</h4><ul>{w.students.split(", ").map((n) => <li key={n}>{n}</li>)}</ul>
          <h4>Instructors</h4><ul>{c.instructors.split(", ").map((n) => <li key={n}>{n}</li>)}</ul>
          {keyDocs.length > 0 && (<><h4>Documents</h4><ul>{keyDocs.slice(0, 8).map((x) => <li key={x.path}><a href={fileUrl(d.base, x.path)} target="_blank" rel="noopener">{label(x.path.replace(/\.pdf$/i, "").split("/").pop()!)}</a></li>)}</ul></>)}
          {w.link && (<><h4>Related</h4><ul><li><a href={MAIN + w.link.href}>{w.link.text}</a></li></ul></>)}
        </aside>
      </div>
      <div className="rule" />
      <div className="pager">
        {prev ? <Link href={`/${prev.slug}/`}>Previous<b>{shortName(prev)}</b></Link> : <span />}
        {next ? <Link href={`/${next.slug}/`} style={{ textAlign: "right" }}>Next<b>{shortName(next)}</b></Link> : <span />}
      </div>
    </>
  );
}
