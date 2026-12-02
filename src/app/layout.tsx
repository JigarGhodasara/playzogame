import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "PlayzoGame",
  description: "Thousands of free games at your fingertips — no downloads, no signups.",
  icons: {
    icon: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Ccircle cx='16' cy='16' r='16' fill='%234c1d95'/%3E%3Ctext x='16' y='23' text-anchor='middle' font-family='Arial Black,Impact,sans-serif' font-weight='900' font-size='20' letter-spacing='-1'%3E%3Ctspan fill='white'%3EP%3C/tspan%3E%3Ctspan fill='%23a78bfa'%3EG%3C/tspan%3E%3C/text%3E%3C/svg%3E",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-5295696551934037" crossOrigin="anonymous"></script>
      </head>
      <body className="min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
