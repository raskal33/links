import type { Metadata, Viewport } from "next";
import { Bebas_Neue, DM_Sans } from "next/font/google";
import "./globals.css";

const bebas = Bebas_Neue({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-bebas",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://e11ven.run"),
  title: "E11VEN Links — World Cup 2026",
  description:
    "Official E11VEN links — play CM26, follow on X & Telegram, trade on Dexscreener, and meet the founder.",
  icons: {
    icon: [
      { url: "/icon-256.png", sizes: "256x256", type: "image/png" },
      { url: "/icon-192.png", sizes: "192x192", type: "image/png" },
    ],
    apple: [{ url: "/icon-256.png", sizes: "256x256", type: "image/png" }],
  },
  openGraph: {
    title: "E11VEN Links",
    description: "World Cup 2026 All-Time Simulator — draft legends, manage, conquer.",
    url: "https://e11ven.run",
    siteName: "E11VEN",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "E11VEN Links",
    description: "World Cup 2026 All-Time Simulator — draft legends, manage, conquer.",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#000000",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${bebas.variable} ${dmSans.variable}`}>
      <body className="min-h-screen bg-black font-body text-foreground antialiased">
        {children}
      </body>
    </html>
  );
}
