import type React from "react"
import Script from "next/script"
import type { Metadata } from "next"
import { Tajawal } from "next/font/google"
import "./globals.css"

const tajawal = Tajawal({ subsets: ["arabic"], weight: ["400", "500", "700", "800"], display: "swap" })

export const metadata: Metadata = {
  title: "ميكروبليدنغ — التدريب العملي",
  description: "دليل تفاعلي للتدريب العملي على الميكروبليدنغ",
    generator: 'v0.app'
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="ar" dir="rtl">
      <head>
        {process.env.NODE_ENV === "development" && (
          <Script
            src="//unpkg.com/react-grab/dist/index.global.js"
            crossOrigin="anonymous"
            strategy="beforeInteractive"
          />
        )}
      </head>
      <body className={tajawal.className}>{children}</body>
    </html>
  )
}
