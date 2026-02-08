import type { Metadata } from "next";
import { Space_Grotesk, Inter } from "next/font/google";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Anshul Bhuria | AI/ML Developer & Full Stack Engineer",
  description: "Portfolio of Anshul Bhuria - A passionate B.Tech student specializing in Artificial Intelligence and Machine Learning at Lovely Professional University. Building intelligent systems and full-stack applications.",
  keywords: ["Anshul Bhuria", "AI/ML Developer", "Full Stack Developer", "Portfolio", "Machine Learning", "Python", "React", "Next.js"],
  authors: [{ name: "Anshul Bhuria" }],
  creator: "Anshul Bhuria",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://anshulbhuria.dev",
    title: "Anshul Bhuria | AI/ML Developer & Full Stack Engineer",
    description: "Portfolio of Anshul Bhuria - A passionate B.Tech student specializing in Artificial Intelligence and Machine Learning.",
    siteName: "Anshul Bhuria Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Anshul Bhuria | AI/ML Developer & Full Stack Engineer",
    description: "Portfolio of Anshul Bhuria - Building intelligent systems and full-stack applications.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${spaceGrotesk.variable} ${inter.variable} antialiased font-sans`}
      >
        {/* Noise overlay for texture */}
        <div className="noise-overlay" />
        {children}
      </body>
    </html>
  );
}
