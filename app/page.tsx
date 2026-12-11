import Link from "next/link";
import { course as c, summary, terms } from "@/lib/site";
import Tiles from "@/components/Tiles";

export default function Home() {
  return (
    <>
      <div className="entry course">
        <article>
          <h1>{c.title}</h1>
          <p className="meta">{c.code}, {terms.map((t) => t.term).join(" and ")}</p>
          <p className="authors">{c.instructors}</p>
          <h2>Summary</h2>
          {summary.map((p) => <p key={p.slice(0, 20)}>{p}</p>)}
          <h2>Deliverables</h2>
          {terms.map((t) => (
            <div key={t.slug}>
              {terms.length > 1 && <p style={{ margin: "10px 0 2px" }}><b>{t.term}</b></p>}
              <ul className="plain">{(t.deliverables ?? c.deliverables.map((text) => ({ text, href: undefined as string | undefined }))).map((d) => <li key={d.text}>{d.href ? <Link className="lnk" href={d.href}>{d.text}</Link> : d.text}</li>)}</ul>
            </div>
          ))}
          <h2>Prerequisites</h2>
          <p>{c.prerequisites}</p>
        </article>
        <aside className="info" aria-label="Course information">
          <h4>Course</h4><ul><li>{c.code}</li></ul>
          <h4>Semesters</h4><ul>{terms.map((t) => <li key={t.slug}><Link href={`/${t.slug}/`}>{t.term}</Link></li>)}</ul>
          <h4>Where</h4><ul><li>{c.place}</li></ul>
          <h4>{c.instructors.includes(",") ? "Instructors" : "Instructor"}</h4><ul>{c.instructors.split(", ").map((n) => <li key={n}>{n}</li>)}</ul>
        </aside>
      </div>
      {terms.map((t) => (
        <div key={t.slug}>
          <div className="rule" />
          <h2 className="term-h"><Link href={`/${t.slug}/`} style={{ textDecoration: "none" }}>{t.term}</Link></h2>
          <Tiles tiles={t.tiles} />
        </div>
      ))}
    </>
  );
}
