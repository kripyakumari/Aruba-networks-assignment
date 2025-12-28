import type React from "react"
import type { Metadata } from "next"
import { Geist, Geist_Mono } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"

/* Added comments explaining font imports and metadata configuration */

/* Import Geist font family from Google Fonts for clean, modern typography */
const _geist = Geist({ subsets: ["latin"] })
const _geistMono = Geist_Mono({ subsets: ["latin"] })

/* Site metadata - appears in browser tab and search results */
export const metadata: Metadata = {
  title: "Aruba Networks - Authentication",
  description: "Secure. Scalable. Smart Networking Solutions.",
  generator: "v0.app",

  /* Favicon configuration for light/dark theme preferences */
  icons: {
    icon: [
      {
        url: "/icon-light-32x32.png",
        media: "(prefers-color-scheme: light)",
      },
      {
        url: "/icon-dark-32x32.png",
        media: "(prefers-color-scheme: dark)",
      },
      {
        url: "/icon.svg",
        type: "image/svg+xml",
      },
    ],
    apple: "/apple-icon.png",
  },
}

/* Root Layout Component - wraps all pages in the app */
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`font-sans antialiased`}>
        {/* Page content is rendered here */}
        {children}

        {/* Vercel Analytics - tracks page views and performance */}
        <Analytics />
      </body>
    </html>
  )
}
