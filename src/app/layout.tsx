import type { Metadata } from "next"
import { Inter, Plus_Jakarta_Sans } from "next/font/google"
import "./globals.css"
import clsx from "clsx"
import { ThemeProvider } from "@/components/ThemeProvider"

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" })
const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
})

export const metadata: Metadata = {
  title: "TorrFusion - The Ultimate Torrent Search & Downloader",
  description:
    "Search multiple sources, download fast, and play instantly. The all-in-one torrent solution for Android and iOS.",
  keywords: [
    "torrent",
    "downloader",
    "search engine",
    "android",
    "ios",
    "mobile",
    "streaming",
    "magnet links",
  ],
  openGraph: {
    title: "TorrFusion - The Ultimate Torrent Search & Downloader",
    description: "Search multiple sources, download fast, and play instantly.",
    url: "https://torrfusion.com",
    siteName: "TorrFusion",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "TorrFusion",
    description: "The Ultimate Torrent Search & Downloader",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="scroll-smooth" suppressHydrationWarning>
      <body
        className={clsx(
          inter.variable,
          jakarta.variable,
          "font-sans antialiased"
        )}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  )
}
