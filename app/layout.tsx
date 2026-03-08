import type React from "react"
import type { Metadata } from "next"
import { Geist, Geist_Mono } from "next/font/google"
import localFont from "next/font/local"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"

const _geist = Geist({ subsets: ["latin"] })
const _geistMono = Geist_Mono({ subsets: ["latin"] })

const domaine = localFont({
  src: [
    {
      path: "../public/fonts/domaine/DomaineDisplay-Regular.otf",
      weight: "400",
      style: "normal",
    },
    {
      path: "../public/fonts/domaine/DomaineDisplay-RegularItalic.otf",
      weight: "400",
      style: "italic",
    },
    {
      path: "../public/fonts/domaine/DomaineDisplay-Bold.otf",
      weight: "700",
      style: "normal",
    },
    {
      path: "../public/fonts/domaine/DomaineDisplay-BoldItalic.otf",
      weight: "700",
      style: "italic",
    },
  ],
  variable: "--font-domaine",
})

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_APP_URL || "https://v0-walk-and-code-landing-page.vercel.app"),
  title: "Walk & Code — Voice-first development",
  description:
    "Control Cursor, Claude Code, and Codex with your voice. Code while walking, cooking, or away from screens.",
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

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`font-sans antialiased ${domaine.variable}`}>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
