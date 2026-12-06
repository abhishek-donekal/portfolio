import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { CustomCursor } from "@/components/ui/CustomCursor";
import { AsciiLog } from "@/components/providers/AsciiLog";
import { SITE } from "@/lib/constants";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-jetbrains",
  display: "swap",
});

export const metadata: Metadata = {
  title: SITE.title,
  description: SITE.bio,
  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.svg",
    apple: "/profile.png",
  },
  openGraph: {
    title: SITE.title,
    description: SITE.bio,
    type: "website",
    images: [
      {
        url: "/ai-services-poster.png",
        alt: `${SITE.name} — AI agents, data engineering & cloud`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: SITE.title,
    description: SITE.bio,
    images: ["/ai-services-poster.png"],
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
      className={`custom-cursor ${inter.variable} ${jetbrains.variable}`}
    >
      <body className={`relative min-h-screen font-sans ${inter.className}`}>
        <AsciiLog />
        <CustomCursor />
        <div className="relative z-[1] min-h-screen">{children}</div>
      </body>
    </html>
  );
}
