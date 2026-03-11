import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Kyber-Link | Tactical Space & Aviation Dashboard",
    template: "%s | Kyber-Link",
  },
  description:
    "Real-time tactical dashboard for tracking live aircraft, satellites, and space launches. Mission control for the modern era.",
  keywords: ["space tracking", "aviation", "satellites", "OpenSky", "N2YO", "SpaceX", "real-time dashboard"],
  authors: [{ name: "Kyber-Link" }],
  openGraph: {
    title: "Kyber-Link | Tactical Space & Aviation Dashboard",
    description: "Real-time tracking of aircraft, satellites, and launches.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
        {children}
      </body>
    </html>
  );
}
