import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Your Name | Digital Business Card",
  description: "Connect with me through my digital business card.",
  metadataBase: new URL("https://example.com"),
  openGraph: {
    title: "Your Name | Digital Business Card",
    description: "Connect with me.",
    type: "profile",
  },
};

export const viewport: Viewport = {
  themeColor: "#090909",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
