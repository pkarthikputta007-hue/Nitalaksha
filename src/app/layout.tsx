import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Nitalaaksha Architecture - Creating Spaces Through Innovative Design",
  description: "Welcome to Nitalaaksha, crafting timeless interiors that tell your story. Discover a world where design meets emotion.",
  keywords: "architecture, interior design, modern design, innovative spaces, Nitalaaksha",
  authors: [{ name: "Nitalaaksha Architecture" }],
  metadataBase: new URL('https://nitalaaksha.vercel.app'),
  openGraph: {
    title: "Nitalaaksha Architecture - Creating Spaces Through Innovative Design",
    description: "Welcome to Nitalaaksha, crafting timeless interiors that tell your story. Discover a world where design meets emotion.",
    type: "website",
    locale: "en_US",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.className} antialiased`}>
        {children}
      </body>
    </html>
  );
}
