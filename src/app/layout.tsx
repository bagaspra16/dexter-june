import type { Metadata } from "next";
import { IBM_Plex_Mono } from "next/font/google";
import "./globals.css";
import Nav from "@/components/nav";
import { ThemeProvider } from "@/context/theme-context";
import { LanguageProvider } from "@/context/language-context";
import { PersonaProvider } from "@/context/persona-context";

const ibmPlexMono = IBM_Plex_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Dexter Junianika / Bagas Pratama — Portfolio",
  description:
    "Portfolio of Bagas Pratama Junianika (Dexter Junianika) — CS Student at President University (2025), full stack developer with ~3 years of professional experience.",
  keywords: [
    "Dexter Junianika",
    "Bagas Pratama Junianika",
    "President University",
    "Portfolio",
    "Software Developer",
    "Golang",
    "Next.js",
  ],
  authors: [{ name: "Bagas Pratama Junianika" }],
  robots: "index, follow",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${ibmPlexMono.variable}`} suppressHydrationWarning>
      <body className="antialiased min-h-screen" suppressHydrationWarning>
        <ThemeProvider>
          <PersonaProvider>
            <LanguageProvider>
              <Nav />
              {children}
            </LanguageProvider>
          </PersonaProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
