import type { Metadata } from "next";
import { Space_Grotesk, Inter } from "next/font/google";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Lewis Hamilton — Champion. Founder. Visionary.",
  description:
    "The official portfolio of Lewis Hamilton — seven-time Formula 1 World Champion, now driving for Scuderia Ferrari. Explore his 2026 race wins and ventures: Mission 44, Neat Burger, and +44.",
  keywords: [
    "Lewis Hamilton",
    "Formula 1",
    "Ferrari",
    "Mission 44",
    "Neat Burger",
    "+44",
  ],
  openGraph: {
    title: "Lewis Hamilton — Champion. Founder. Visionary.",
    description:
      "Seven-time F1 World Champion. Now with Scuderia Ferrari. Explore the career and ventures of Lewis Hamilton.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${inter.variable} antialiased`}
    >
      <body className="min-h-screen bg-bg text-fg font-sans">
        {children}
      </body>
    </html>
  );
}
