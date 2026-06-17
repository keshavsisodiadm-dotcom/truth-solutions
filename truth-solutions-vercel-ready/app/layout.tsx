import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap"
});

export const metadata: Metadata = {
  metadataBase: new URL("https://truthsolutions.in"),
  title: {
    default: "TRUTH SOLUTIONS PRIVATE LIMITED | Security & Surveillance Services",
    template: "%s | TRUTH SOLUTIONS PRIVATE LIMITED"
  },
  description:
    "Pan India security, surveillance, CCTV monitoring, drone surveillance, and trained personnel for corporate, residential, hospital, industrial, and institutional clients.",
  keywords: [
    "security services India",
    "surveillance services",
    "CCTV monitoring",
    "drone surveillance",
    "corporate security",
    "residential society security",
    "hospital security"
  ],
  openGraph: {
    title: "TRUTH SOLUTIONS PRIVATE LIMITED",
    description:
      "India's trusted security and surveillance partner for enterprise, residential, healthcare, retail, and industrial clients.",
    url: "https://truthsolutions.in",
    siteName: "TRUTH SOLUTIONS PRIVATE LIMITED",
    images: [
      {
        url: "/images/company-logo.avif",
        width: 1200,
        height: 630,
        alt: "TRUTH SOLUTIONS PRIVATE LIMITED logo"
      }
    ],
    locale: "en_IN",
    type: "website"
  },
  alternates: {
    canonical: "/"
  },
  robots: {
    index: true,
    follow: true
  }
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en-IN" suppressHydrationWarning>
      <body className={`${inter.variable} font-sans antialiased`}>
        {children}
      </body>
    </html>
  );
}
