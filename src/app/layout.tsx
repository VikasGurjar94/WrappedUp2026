import type { Metadata, Viewport } from "next";
import {
  Cormorant_Garamond,
  DM_Sans,
  JetBrains_Mono,
  Caveat,
} from "next/font/google";
import "./globals.css";
import { storyConfig } from "@/data/storyConfig";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-dm-sans",
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-jetbrains",
  display: "swap",
});

const caveat = Caveat({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-caveat",
  display: "swap",
});

export const metadata: Metadata = {
  title: storyConfig.meta.title,
  description: `A private ${storyConfig.couple.yearLabel} keepsake made by ${storyConfig.couple.fromName} for ${storyConfig.couple.partnerName}.`,
  appleWebApp: {
    capable: true,
    statusBarStyle: "black-translucent",
    title: storyConfig.meta.title,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
  themeColor: storyConfig.theme.backgroundBase,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${dmSans.variable} ${jetbrains.variable} ${caveat.variable}`}
    >
      <body
        className="font-sans antialiased overflow-hidden"
        style={
          {
            "--accent-primary": storyConfig.theme.accentPrimary,
            "--accent-secondary": storyConfig.theme.accentSecondary,
            "--bg-base": storyConfig.theme.backgroundBase,
            "--paper": storyConfig.theme.paperSurface,
            "--paper-ink": storyConfig.theme.paperInk,
            backgroundColor: storyConfig.theme.backgroundBase,
          } as React.CSSProperties
        }
      >
        {children}
      </body>
    </html>
  );
}
