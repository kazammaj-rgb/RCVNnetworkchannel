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
    default: "RCVN Network Channel Entertainment Inc",
    template: "%s | RCVN Network Channel Entertainment Inc",
  },
  description: "Premium regional digital media network with live news, entertainment, education, and community storytelling.",
  keywords: ["RCVN", "news", "regional media", "entertainment", "philippines"],
  openGraph: {
    title: "RCVN Network Channel Entertainment Inc",
    description: "A modern news and entertainment portal built for the region.",
    type: "website",
    locale: "en_PH",
  },
  twitter: {
    card: "summary_large_image",
    title: "RCVN Network Channel Entertainment Inc",
    description: "A modern news and entertainment portal built for the region.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
