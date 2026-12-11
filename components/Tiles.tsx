import Link from "next/link";
import { u, type Tile } from "@/lib/site";

export default function Tiles({ tiles }: { tiles: Tile[] }) {
  return (
    <div className="grid">
      {tiles.map((t) => (
        <Link className="card" key={t.href} href={t.href}>
          <div className="im">{t.cover ? <img src={u(t.cover)} alt="" loading="lazy" /> : <span className="blank" aria-hidden="true" />}</div>
          <h3>{t.title} <em>— {t.sub}</em></h3>
          {t.short && <p>{t.short}</p>}
        </Link>
      ))}
    </div>
  );
}
