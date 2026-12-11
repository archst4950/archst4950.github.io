import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Work } from "@/content/teaching";
import { course as c, terms, termBy, u, type Term } from "@/lib/site";
import WorkView from "@/components/WorkView";

export function generateStaticParams() {
  return terms.flatMap((t) => [...t.sections.map((s) => s.id), ...t.pages.map((w) => w.slug!)].map((item) => ({ term: t.slug, item })));
}

export async function generateMetadata({ params }: { params: Promise<{ term: string; item: string }> }): Promise<Metadata> {
  const { term, item } = await params;
  const t = termBy(term)!;
  const sections = t.sections, pages = t.pages, TERM = t.term;
  const s = sections.find((x) => x.id === item);
  const w = pages.find((x) => x.slug === item);
  return { title: s ? s.nav ?? s.title : w ? w.project.split(":")[0] : TERM, description: s?.short ?? w?.desc };
}

function Row({ w, t }: { w: Work; t: Term }) {
  const TERM_SLUG = t.slug;
  const href = w.slug ? `/${TERM_SLUG}/${w.slug}/` : "#boards";
  const img = w.cover ? u(w.cover) : w.pages ? u(`/img/page-${w.pages[0]}.jpg`) : null;
  return (
    <tr>
      <td className="hide-s cv">{img && (w.slug ? <Link href={href} tabIndex={-1} aria-hidden="true"><img src={img} alt="" loading="lazy" /></Link> : <a href={href} tabIndex={-1} aria-hidden="true"><img src={img} alt="" loading="lazy" /></a>)}</td>
      <td>
        {w.slug ? <Link className="lnk" href={href}>{w.project}</Link> : <a className="lnk" href={href}>{w.project}</a>}
        <span className="who">{w.students}</span>
        {w.desc && <span className="desc">{w.desc}</span>}
        {w.award && <span className="award">{w.award}</span>}
      </td>
      <td className="hide-s">{w.students}</td>
      <td className="n">{w.slug ? <Link className="lnk" href={`${href}#files`}>Files</Link> : <a className="lnk" href={href}>Boards</a>}</td>
    </tr>
  );
}

export default async function Item({ params }: { params: Promise<{ term: string; item: string }> }) {
  const { term, item } = await params;
  const t = termBy(term);
  if (!t) notFound();
  const { sections, pages, inSection, term: TERM, slug: TERM_SLUG } = t;
  if (pages.some((w) => w.slug === item)) return <WorkView t={t} work={item} />;
  const i = sections.findIndex((x) => x.id === item);
  if (i < 0) notFound();
  const s = sections[i];
  const list = inSection(s);
  const boards = list.filter((w) => !w.slug && w.pages);
  const prev = sections[i - 1], next = sections[i + 1];
  return (
    <>
      <div className="crumb"><Link href={`/${TERM_SLUG}/`}>{TERM}</Link> / <b>{s.nav ?? s.title}</b></div>
      <div className="entry course">
        <article>
          <h1>{s.title}</h1>
          <p className="meta">{c.code}, {c.title}, {TERM}</p>
          <p>{s.note}</p>
          {s.files.length > 0 && <p>{s.files.map((f) => <a key={f.href} className="lnk" href={u(f.href)} target="_blank" rel="noopener">{f.text}</a>)}</p>}
          {list.length > 0 && (
            <table className="tbl work">
              <thead><tr><th className="hide-s"></th><th>Project</th><th className="hide-s">Students</th><th className="n">Files</th></tr></thead>
              <tbody>{list.map((w) => <Row key={w.project} w={w} t={t} />)}</tbody>
            </table>
          )}
          {boards.map((w) => (
            <section key={w.project} id="boards">
              <h2>{w.project}</h2>
              <p className="authors" style={{ margin: "0 0 6px" }}>{w.students}, {w.term}</p>
              {w.pages?.map((p) => (
                <figure className="board" key={p}>
                  <a href={u(`/img/page-${p}.jpg`)} target="_blank" rel="noopener"><img src={u(`/img/page-${p}.jpg`)} alt={`${w.project}, ${w.students}`} loading="lazy" /></a>
                </figure>
              ))}
            </section>
          ))}
        </article>
        <aside className="info" aria-label="Section information">
          <h4>Course</h4><ul><li><Link href="/">{c.code}</Link></li><li>{c.title}</li></ul>
          <h4>Term</h4><ul><li><Link href={`/${TERM_SLUG}/`}>{TERM}</Link></li></ul>
          {list.length > 0 && <><h4>Projects</h4><ul><li>{list.filter((w) => w.slug).length} student projects</li></ul></>}
          {s.files.length > 0 && <><h4>Handouts</h4><ul>{s.files.map((f) => <li key={f.href}><a href={u(f.href)} target="_blank" rel="noopener">{f.text.replace(" (PDF)", "")}</a></li>)}</ul></>}
        </aside>
      </div>
      <div className="rule" />
      <div className="pager">
        {prev ? <Link href={`/${TERM_SLUG}/${prev.id}/`}>Previous<b>{prev.nav ?? prev.title}</b></Link> : <span />}
        {next ? <Link href={`/${TERM_SLUG}/${next.id}/`} style={{ textAlign: "right" }}>Next<b>{next.nav ?? next.title}</b></Link> : <span />}
      </div>
    </>
  );
}
