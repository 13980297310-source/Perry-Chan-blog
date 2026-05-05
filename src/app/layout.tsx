import type { Metadata } from "next";
import { Geist, Geist_Mono, Noto_Sans_SC } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import CommandPalette from "@/components/CommandPalette";
import { AudioProvider } from "@/components/AudioContext";
import { personalInfo } from "@/data/modules/personal";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const notoSansSC = Noto_Sans_SC({
  weight: ["400", "700", "900"],
  variable: "--font-noto-sc",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Perry's Retro Blog",
  description: "A retro anime style personal blog and portfolio.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="zh-CN"
      className={`${geistSans.variable} ${geistMono.variable} ${notoSansSC.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col relative bg-retro-bg text-retro-text font-sans">
        {/* 全局音频上下文提供者 */}
        <AudioProvider audioUrl={personalInfo.nowPlaying.audioUrl}>
          <Navbar />
          <CommandPalette />
          <main className="flex-1 pt-24 pb-12 px-4 w-full max-w-4xl mx-auto z-10">
            {children}
          </main>
        </AudioProvider>
      </body>
    </html>
  );
}
