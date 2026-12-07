import type { Metadata, Viewport } from "next";
import { profile } from "./portfolio";
import "./globals.css";

export const metadata: Metadata = {
  title: `${profile.name} · Terminal`,
  description: `${profile.summary} Explore my work through an interactive terminal portfolio.`,
  icons: {
    icon: [{ url: "/brand/favicon-on-light.ico", sizes: "any", media: "(prefers-color-scheme: light)" }],
  },
  openGraph: {
    title: `${profile.name} · Terminal`,
    description: profile.summary,
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#0A0E17",
  colorScheme: "dark",
  viewportFit: "cover",
  interactiveWidget: "resizes-content",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
