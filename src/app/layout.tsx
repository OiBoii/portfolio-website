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
  title: "Omer Ifrah | Product Solutions Engineer",
  description: "Portfolio of Omer Ifrah, Product Solutions Engineer & UX Designer specializing in POCs, demos, and AI workflows.",
  openGraph: {
    title: "Omer Ifrah | Product Solutions Engineer",
    description: "Bridging the gap between UX, engineering, and customer communication.",
    url: "https://portfolio.omerifrah.com",
    siteName: "Omer Ifrah Portfolio",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Omer Ifrah | Product Solutions Engineer",
    description: "Bridging the gap between UX, engineering, and customer communication.",
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark scroll-smooth">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased min-h-screen bg-zinc-950 text-white selection:bg-blue-500/30 selection:text-blue-200`}
      >
        <a 
          href="#main-content" 
          className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2 focus:bg-blue-600 focus:text-white focus:rounded-md focus:outline-none"
        >
          Skip to main content
        </a>
        <main id="main-content" className="relative z-10">
          {children}
        </main>
      </body>
    </html>
  );
}