import "./globals.css"; // first: declares the cascade-layer order before any Astryx stylesheet

import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Geist } from "next/font/google";
import { Cursor } from "@/components/Cursor";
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

// Display face: a variable grotesque with weight and width axes. The weight and width
// axes drive the emphasis and the letters that swell under the cursor.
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
  themeColor: "#0B0B0C",
  colorScheme: "dark",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-IN" data-theme="dark" className={`${geist.variable} ${bricolage.variable}`}>
      <body className="min-h-dvh antialiased">
        <a
          href="#main"
          className="pill pill-accent sr-only focus:not-sr-only focus:fixed focus:top-16 focus:left-4 focus:z-[100]"
        >
          Skip to content
        </a>
        <Theme theme={themes[defaultThemeSlug]} mode="dark">
          <MotionProvider>
            <Header />
            <main id="main" className="relative isolate">{children}</main>
            <Footer />
            <Cursor />
          </MotionProvider>
        </Theme>
      </body>
    </html>
  );
}
