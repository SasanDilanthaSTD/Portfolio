import type { Metadata, Viewport } from "next";
import "@fontsource-variable/inter";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.sasan-dilantha.me"),
  title: "Sasan Dilantha — Software Engineer & AI/ML Developer",
  description: "Computer Science undergraduate building thoughtful software, intelligent systems, and full-stack products.",
  openGraph: {
    title: "Sasan Dilantha — Software Engineer & AI/ML Developer",
    description: "Building thoughtful software and intelligent systems for the real world.",
    type: "website",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#060606",
  colorScheme: "dark",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
