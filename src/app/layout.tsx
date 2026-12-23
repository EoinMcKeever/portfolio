import { origin } from "@/lib/site";
import type { Metadata } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import { ThemeProvider } from "next-themes";
import { Header } from "@/components/header";
import { Footer } from "@/components/layout";
import { profile } from "@/data/profile";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: profile.name + " — Software Engineer in Ireland",
    template: "%s | " + profile.name,
  },
  description:
    "Software engineering, data and cloud infrastructure by Eoin Mc Keever. Explore my experience, technical work and an automated CI/CD pipeline.",
  metadataBase: new URL(
    origin ??
      (process.env.VERCEL_URL ? "https://" + process.env.VERCEL_URL : "http://localhost:3000"),
  ),
  robots: { index: Boolean(origin), follow: Boolean(origin) },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en-IE"
      className={GeistSans.variable + " " + GeistMono.variable}
      suppressHydrationWarning
    >
      <body>
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          storageKey="emk-theme"
          disableTransitionOnChange
        >
          <a className="skip" href="#main">
            Skip to content
          </a>
          <Header />
          <main id="main" tabIndex={-1}>
            {children}
          </main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
