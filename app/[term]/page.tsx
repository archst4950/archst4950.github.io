import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { terms, termBy, course } from "@/lib/site";
import Tiles from "@/components/Tiles";

export function generateStaticParams() {
  return terms.map((t) => ({ term: t.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ term: string }> }): Promise<Metadata> {
  const { term } = await params;
  return { title: termBy(term)?.term };
}

export default async function Term({ params }: { params: Promise<{ term: string }> }) {
  const { term } = await params;
  const t = termBy(term);
  if (!t) notFound();
  return (
    <>
      <div className="crumb"><Link href="/">{course.code}</Link> / <b>{t.term}</b></div>
      <h2 className="term-h" style={{ marginTop: 10 }}>{t.term}</h2>
      <Tiles tiles={t.tiles} />
    </>
  );
}
