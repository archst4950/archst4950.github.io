import Link from "next/link";
import { course as c, summary, deliverables, TERM, TERM_SLUG } from "@/lib/site";
import Tiles from "@/components/Tiles";

export default function Home() {
  return (
    <>
      <div className="entry course">
        <article>
          <h1>{c.title}</h1>
          <p className="meta">{c.code}, {TERM}</p>
          <p className="authors">{c.instructors}</p>
          <h2>Summary</h2>
          {summary.map((p) => <p key={p.slice(0, 20)}>{p}</p>)}
          <h2>Deliverables</h2>
          <ul className="plain">{deliverables.map((d) => <li key={d.text}>{d.href ? <Link className="lnk" href={d.href}>{d.text}</Link> : d.text}</li>)}</ul>
          <h2>Prerequisites</h2>
          <p>{c.prerequisites}</p>
        </article>
        <aside className="info" aria-label="Course information">
          <h4>Course</h4><ul><li>{c.code}</li></ul>
          <h4>Semesters</h4><ul><li><Link href={`/${TERM_SLUG}/`}>{TERM}</Link></li></ul>
          <h4>Where</h4><ul><li>{c.place}</li></ul>
          <h4>{c.instructors.includes(",") ? "Instructors" : "Instructor"}</h4><ul>{c.instructors.split(", ").map((n) => <li key={n}>{n}</li>)}</ul>
        </aside>
      </div>
      <div className="rule" />
      <h2 className="term-h"><Link href={`/${TERM_SLUG}/`} style={{ textDecoration: "none" }}>{TERM}</Link></h2>
      <Tiles />
    </>
  );
}
