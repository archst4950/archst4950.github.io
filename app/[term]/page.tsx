import type { Metadata } from "next";
import { TERM, TERM_SLUG, course } from "@/lib/site";
import Link from "next/link";
import Tiles from "@/components/Tiles";

export function generateStaticParams() {
  return [{ term: TERM_SLUG }];
}

export const metadata: Metadata = { title: TERM };

export default function Term() {
  return (
    <>
      <div className="crumb"><Link href="/">{course.code}</Link> / <b>{TERM}</b></div>
      <h2 className="term-h" style={{ marginTop: 10 }}>{TERM}</h2>
      <Tiles />
    </>
  );
}
