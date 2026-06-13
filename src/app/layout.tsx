import type { Metadata } from "next";
import { Press_Start_2P, VT323, Inter } from "next/font/google";
import "./globals.css";
import AchievementToastHost from "@/components/effects/AchievementToastHost";
import PixelParticles from "@/components/effects/PixelParticles";
import BackgroundMusic from "@/components/effects/BackgroundMusic";

const pressStart2P = Press_Start_2P({
  variable: "--font-press-start",
  weight: "400",
  subsets: ["latin"],
});

const vt323 = VT323({
  variable: "--font-vt323",
  weight: "400",
  subsets: ["latin"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Kasib Affan | AI Trainer Portfolio",
  description:
    "Mohammad Kasib Affan's portfolio, presented as a Pokemon-style adventure through his projects, skills, and certifications as an AI Trainer.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${pressStart2P.variable} ${vt323.variable} ${inter.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-background text-foreground overflow-x-hidden">
        <PixelParticles />
        <BackgroundMusic />
        {children}
        <AchievementToastHost />
      </body>
    </html>
  );
}
