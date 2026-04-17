import type { Metadata } from "next";
import "./globals.css";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Written in Parables | D.C. Burton",
  description: "Ancient ceremonial myths and graphic novels by D.C. Burton.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body suppressHydrationWarning>
        <div className="dust-overlay" />
        <nav style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: '100%',
          display: 'flex',
          justifyContent: 'center',
          padding: '2rem',
          zIndex: 1000,
          fontFamily: 'var(--font-heading)',
          letterSpacing: '0.2em',
          fontSize: '0.8rem'
        }}>
          <ul style={{
            display: 'flex',
            gap: '3rem',
            listStyle: 'none'
          }}>
            <li><Link href="/">HOME</Link></li>
            <li><Link href="/book">THE SAGA</Link></li>
            <li><Link href="/portal">VISUAL NOVEL</Link></li>
            <li><Link href="/about">ABOUT</Link></li>
          </ul>
        </nav>
        <main className="page-fade">
          {children}
        </main>
      </body>
    </html>
  );
}
