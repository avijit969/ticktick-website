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
  title: "TickTick - Modern Real-time Reminders",
  description: "A modern, offline-first, real-time reminder application built with React Native and InstantDB.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-background text-foreground`}
      >
        <div className="fixed inset-0 z-[-1] overflow-hidden pointer-events-none">
          <div className="absolute -top-[20%] -left-[10%] w-[50%] h-[50%] bg-indigo-600/20 rounded-full blur-[120px]" />
          <div className="absolute top-[40%] right-[0%] w-[40%] h-[40%] bg-purple-600/10 rounded-full blur-[100px]" />
          <div className="absolute -bottom-[20%] left-[20%] w-[50%] h-[50%] bg-pink-600/10 rounded-full blur-[120px]" />
        </div>
        {children}
      </body>
    </html>
  );
}
