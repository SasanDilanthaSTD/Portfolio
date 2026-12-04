import type { Metadata, Viewport } from "next";
import "@fontsource-variable/inter";
import "./globals.css";
import { OdinCompanion } from "@/components/odin-companion";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.sasan-dilantha.me"),
  title: "Sasan Dilantha — Software Engineer & AI/ML Developer",
  description: "Computer Science graduate building production software, intelligent systems, data platforms, and connected products.",
  openGraph: {
    title: "Sasan Dilantha — Software Engineer & AI/ML Developer",
    description: "Building production software and intelligent systems for the real world.",
    type: "website",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [{ media: "(prefers-color-scheme: light)", color: "#f2f5fc" }, { media: "(prefers-color-scheme: dark)", color: "#080f23" }],
  colorScheme: "light dark",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" data-scroll-behavior="smooth" suppressHydrationWarning>
      <head><script dangerouslySetInnerHTML={{ __html: `(function(){try{var t=localStorage.getItem('portfolio-theme');document.documentElement.dataset.theme=t==='light'||t==='dark'?t:matchMedia('(prefers-color-scheme: light)').matches?'light':'dark'}catch(e){document.documentElement.dataset.theme='dark'}})()` }} /></head>
      <body>{children}<OdinCompanion /></body>
    </html>
  );
}
