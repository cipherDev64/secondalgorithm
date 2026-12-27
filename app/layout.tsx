import "./globals.css"; // first: declares the cascade-layer order before any Astryx stylesheet

import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Geist } from "next/font/google";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { MotionProvider } from "@/components/Motion";
import { site } from "@/content/site";
import { pageMeta } from "@/lib/meta";
import { Theme } from "@astryxdesign/core/theme";
import { defaultThemeSlug, themes } from "@/astryx-themes";

const geist = Geist({
  variable: "--font-geist",
  subsets: ["latin"],
  display: "swap",
});

// Display face: a variable grotesque with weight and width axes, set heavy and tight.
const bricolage = Bricolage_Grotesque({
  variable: "--font-bricolage",
  subsets: ["latin"],
  axes: ["wdth"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  applicationName: site.name,
  ...pageMeta({ description: site.description, path: "/" }),
};

export const viewport: Viewport = {
  themeColor: "#FAF8F4",
  colorScheme: "light",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-IN" data-theme="light" className={`${geist.variable} ${bricolage.variable}`}>
      <body className="min-h-dvh antialiased">
        <a
          href="#main"
          className="pill pill-ink sr-only focus:not-sr-only focus:fixed focus:top-16 focus:left-4 focus:z-[100]"
        >
          Skip to content
        </a>
        <Theme theme={themes[defaultThemeSlug]} mode="light">
          <MotionProvider>
            <Header />
            <main id="main" className="relative isolate">{children}</main>
            <Footer />
          </MotionProvider>
        </Theme>
      </body>
    </html>
  );
}
