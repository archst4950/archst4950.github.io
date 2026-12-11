import type { Metadata } from "next";
import Link from "next/link";
import "@fontsource-variable/inter-tight";
import "@fontsource-variable/inter";
import "./globals.css";
import { MAIN } from "@/lib/site";

export const metadata: Metadata = {
  title: { default: "Parametric Design and Digital Fabrication, Fall 2026", template: "%s · Digital Fabrication, Fall 2026" },
  description: "ARCHST 4950 / 7950, Fall 2026, University of Missouri. Student work: business card holder competition, Pocket Sensor Pod and parametric neighborhood.",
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
            <Link className="name" href="/">Digital Fabrication<small>ARCHST 4950 / 7950, Fall 2026</small></Link>
            <nav className="tabs" aria-label="Main">
              <Link href="/#card-holder">Card Holder</Link>
              <Link href="/#sensor-pod">Sensor Pod</Link>
              <Link href="/#neighborhood">Neighborhood</Link>
              <a href={MAIN}>Jayedi Aman</a>
            </nav>
          </header>
          <div className="rule" />
          <main>{children}</main>
          <div className="rule" />
          <footer className="site">
            <span>Department of Architectural Studies, University of Missouri</span>
            <span>Instructors: Jayedi Aman, Debora Verniz</span>
          </footer>
        </div>
      </body>
    </html>
  );
}
