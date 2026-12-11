import type { Metadata } from "next";
import Link from "next/link";
import "@fontsource-variable/inter-tight";
import "@fontsource-variable/inter";
import "./globals.css";
import { site, course, sections } from "@/lib/site";

export const metadata: Metadata = {
  title: { default: `${course.title}, ${site.term}`, template: `%s · ${site.short}, ${site.term}` },
  description: site.description,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://use.typekit.net" crossOrigin="" />
        <link rel="stylesheet" href="https://use.typekit.net/oip7glk.css" />
      </head>
      <body>
        <div className="wrap">
          <header className="site">
            <span className="cross l" aria-hidden>+</span>
            <span className="cross r" aria-hidden>+</span>
            <Link className="name" href="/">{site.short}<small>{course.code}, {site.term}</small></Link>
            <nav className="tabs" aria-label="Main">
              {sections.map((s) => <Link key={s.id} href={`/#${s.id}`}>{s.nav ?? s.title}</Link>)}
            </nav>
          </header>
          <div className="rule" />
          <main>{children}</main>
          <div className="rule" />
          <footer className="site">
            <span>{site.footer}</span>
            <span>{course.instructors.includes(",") ? "Instructors" : "Instructor"}: {course.instructors}</span>
          </footer>
        </div>
      </body>
    </html>
  );
}
