import type { Metadata } from "next";
import { Archivo, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";

const archivo = Archivo({ variable: "--font-archivo", subsets: ["latin"], axes: ["wdth"] });
const plexMono = IBM_Plex_Mono({ variable: "--font-plex-mono", subsets: ["latin"], weight: ["400", "500"] });

export const metadata: Metadata = {
  title: "Jonathan Phung | Software Engineer",
  description:
    "Jonathan Phung is an SFSU computer science student, graduating May 2027, building backend systems and full-stack products with Java, Spring Boot, TypeScript, and Next.js.",
  applicationName: "Jonathan Phung Portfolio",
  authors: [{ name: "Jonathan Phung" }],
  creator: "Jonathan Phung",
  keywords: [
    "Jonathan Phung",
    "software engineer",
    "web app engineer",
    "React engineer",
    "Next.js engineer",
    "San Francisco software engineer",
    "software engineering intern",
  ],
  robots: { index: true, follow: true },
  openGraph: {
    title: "Jonathan Phung | Software Engineer",
    description: "Projects, experience, and contact information.",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "Jonathan Phung | Software Engineer",
    description: "Projects, experience, and contact information.",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${archivo.variable} ${plexMono.variable}`}>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Person",
              name: "Jonathan Phung",
              jobTitle: "Software Engineer",
              alumniOf: {
                "@type": "CollegeOrUniversity",
                name: "San Francisco State University",
              },
              sameAs: [
                "https://www.linkedin.com/in/jonathanphuung",
                "https://github.com/jonathanphuung",
              ],
              knowsAbout: ["React", "Next.js", "TypeScript", "Java", "Python", "PostgreSQL"],
            }).replace(/</g, "\\u003c"),
          }}
        />
        {children}
      </body>
    </html>
  );
}
