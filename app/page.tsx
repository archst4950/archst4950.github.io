import Link from "next/link";
import { course as c, summary, sections, inGroup, work, u, MAIN } from "@/lib/site";
import type { Work } from "@/content/teaching";

const ext = (h: string) => (h.startsWith("/") ? u(h) : h);
const related = (h: string) => (h.startsWith("/") ? MAIN + h : h);

function Row({ w }: { w: Work }) {
  const href = w.slug ? `/${w.slug}/` : "#boards";
  const img = w.cover ? u(w.cover) : w.pages ? u(`/img/page-${w.pages[0]}.jpg`) : null;
  return (
    <tr>
      <td className="hide-s cv">{img && (w.slug ? <Link href={href} tabIndex={-1} aria-hidden="true"><img src={img} alt="" loading="lazy" /></Link> : <a href={href} tabIndex={-1} aria-hidden="true"><img src={img} alt="" loading="lazy" /></a>)}</td>
      <td>
        {w.slug ? <Link className="lnk" href={href}>{w.project}</Link> : <a className="lnk" href={href}>{w.project}</a>}
        {w.link && <> · <a className="lnk" href={related(w.link.href)}>{w.link.text}</a></>}
        <span className="who">{w.students}</span>
        {w.desc && <span className="desc">{w.desc}</span>}
        {w.award && <span className="award">{w.award}</span>}
      </td>
      <td className="hide-s">{w.students}</td>
      <td className="n">{w.slug ? <Link className="lnk" href={`${href}#files`}>Files</Link> : <a className="lnk" href={href}>Boards</a>}</td>
    </tr>
  );
}

export default function Home() {
  const boards = work.filter((w) => !w.slug && w.pages);
  return (
    <>
      <div className="entry course">
        <article>
          <h1>{c.title}</h1>
          <p className="meta">{c.code}, Fall 2026</p>
          <p className="authors">{c.instructors}</p>

          <h2>Summary</h2>
          {summary.map((p) => <p key={p.slice(0, 20)}>{p}</p>)}

          <h2>Deliverables</h2>
          <ul className="plain">{sections.map((s) => <li key={s.id}><a className="lnk" href={`#${s.id}`}>{s.title}</a></li>)}</ul>

          <h2>Prerequisites</h2>
          <p>{c.prerequisites}</p>

          {sections.map((s, i) => {
            const list = inGroup(s.group);
            return (
              <section key={s.id} id={s.id}>
                <h2>{String(i + 1).padStart(2, "0")} · {s.title}</h2>
                <p>{s.note}</p>
                {s.files.length > 0 && <p>{s.files.map((f) => <a key={f.href} className="lnk" href={ext(f.href)} target="_blank" rel="noopener">{f.text}</a>)}</p>}
                {list.length > 0 && (
                  <table className="tbl work">
                    <thead><tr><th className="hide-s"></th><th>Project</th><th className="hide-s">Students</th><th className="n">Files</th></tr></thead>
                    <tbody>{list.map((w) => <Row key={w.project} w={w} />)}</tbody>
                  </table>
                )}
              </section>
            );
          })}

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
        <aside className="info" aria-label="Course information">
          <h4>Course</h4><ul><li>{c.code}</li></ul>
          <h4>Term</h4><ul><li>Fall 2026</li></ul>
          <h4>Where</h4><ul><li>{c.place}</li></ul>
          <h4>Instructors</h4><ul>{c.instructors.split(", ").map((n) => <li key={n}>{n}</li>)}</ul>
          <h4>Deliverables</h4>
          <ul>{sections.map((s) => <li key={s.id}><a href={`#${s.id}`}>{s.title.split(",")[0]}</a> {inGroup(s.group).length > 0 && <span className="cnt">{inGroup(s.group).length}</span>}</li>)}</ul>
          <h4>Handouts</h4>
          <ul>{sections.flatMap((s) => s.files).map((f) => <li key={f.href}><a href={ext(f.href)} target="_blank" rel="noopener">{f.text.replace(" (PDF)", "")}</a></li>)}</ul>
          <h4>More</h4>
          <ul><li><a href={`${MAIN}/teaching/digital-fabrication/`}>All semesters of this course</a></li><li><a href={`${MAIN}/projects/pocket-sensor-pod/`}>Pocket Sensor Pod research</a></li></ul>
        </aside>
      </div>
    </>
  );
}
