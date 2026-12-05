import type { Metadata } from "next";
import { Nunito, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const nunito = Nunito({
  variable: "--font-nunito",
  subsets: ["latin"],
  weight: ["400", "600", "700", "800"],
});

const jetMono = JetBrains_Mono({
  variable: "--font-jetmono",
  subsets: ["latin"],
  weight: ["400", "700"],
});

export const metadata: Metadata = {
  title: "Kodumi — Learn Python Offline",
  description:
    "Kodumi is an offline-first, gamified Python learning app for Android with original pixel-art companions. Download the official APK — no account, no internet needed.",
  keywords: [
    "Kodumi",
    "learn Python",
    "offline learning",
    "gamified learning",
    "Android APK",
    "pixel art",
  ],
  icons: {
    icon: "/kodumi/favicon.png",
  },
  openGraph: {
    title: "Kodumi — Learn Python Offline",
    description:
      "Offline-first, gamified Python learning for Android. Five pixel-art companions, randomized exams, zero accounts.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${nunito.variable} ${jetMono.variable} antialiased bg-background text-foreground`}
      >
        {children}
      </body>
    </html>
  );
}
