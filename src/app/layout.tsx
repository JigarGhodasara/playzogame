import type { Metadata, Viewport } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const viewport: Viewport = {
  themeColor: "#4c1d95",
};

export const metadata: Metadata = {
  appleWebApp: { capable: true, title: "PlayzoGame", statusBarStyle: "black-translucent" },
  title: {
    default: "Play Free Online Games – No Downloads, No Signups | PlayzoGame",
    template: "%s - PlayzoGame",
  },
  description: "Play free browser games on PlayzoGame. Explore classic arcade games, puzzles, brain games and casual challenges without downloading or signing up.",
  keywords: ["free browser games no download", "free online games without login", "casual games for pc and mobile", "quick games to play during breaks", "free online games", "play games online", "HTML5 games", "browser games", "no download games", "free games", "arcade games", "puzzle games", "classic games", "playzogame"],
  authors: [{ name: "PlayzoGame" }],
  creator: "PlayzoGame",
  publisher: "PlayzoGame",
  metadataBase: new URL("https://www.playzogame.com"),
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://www.playzogame.com",
    siteName: "PlayzoGame",
    title: "Play Free Online Games – No Downloads, No Signups | PlayzoGame",
    description: "Play free browser games on PlayzoGame. Explore classic arcade games, puzzles, brain games and casual challenges without downloading or signing up.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Play Free Online Games – No Downloads, No Signups | PlayzoGame",
    description: "Play free browser games on PlayzoGame. Explore classic arcade games, puzzles, brain games and casual challenges without downloading or signing up.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    apple: "/apple-touch-icon.png",
    icon: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Ccircle cx='16' cy='16' r='16' fill='%234c1d95'/%3E%3Ctext x='16' y='23' text-anchor='middle' font-family='Arial Black,Impact,sans-serif' font-weight='900' font-size='20' letter-spacing='-1'%3E%3Ctspan fill='white'%3EP%3C/tspan%3E%3Ctspan fill='%23a78bfa'%3EG%3C/tspan%3E%3C/text%3E%3C/svg%3E",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script async src="https://www.googletagmanager.com/gtag/js?id=G-WPZSY8F13H"></script>
        <script dangerouslySetInnerHTML={{ __html: `window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','G-WPZSY8F13H');` }} />
        <script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-5295696551934037" crossOrigin="anonymous"></script>
      </head>
      <body className="min-h-screen flex flex-col">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "WebSite",
              name: "PlayzoGame",
              url: "https://www.playzogame.com",
              description: "Play 30 free online HTML5 games instantly. No downloads, no signups required.",
              potentialAction: {
                "@type": "SearchAction",
                target: "https://www.playzogame.com/?q={search_term_string}",
                "query-input": "required name=search_term_string",
              },
            }),
          }}
        />
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
