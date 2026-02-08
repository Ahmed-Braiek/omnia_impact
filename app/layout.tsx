// app/layout.tsx - FIXED VERSION
import React from "react"
import type { Metadata, Viewport } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import './globals.css'

const geist = Geist({ 
  subsets: ['latin'],
  variable: '--font-geist',
})

const geistMono = Geist_Mono({ 
  subsets: ['latin'],
  variable: '--font-geist-mono',
})

export const metadata: Metadata = {
  title: 'OMNIA - Charity Tracking Platform',
  description: 'Field operations platform for humanitarian associations to manage families, track visits, and record aid distribution',
  generator: 'v0.app',
}

// Viewport must be a separate export in Next.js 14+
export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${geist.variable} ${geistMono.variable}`} suppressHydrationWarning>
      <head>
        {/* Leaflet CSS will be imported in the component */}
        <link rel="stylesheet" href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css"
          integrity="sha256-p4NxAoJBhIIN+hmNHrzRCf9tD/miZyoHS5obTRR9BMY="
          crossOrigin=""
        />
        {/* Dark mode initialization script */}
        <script dangerouslySetInnerHTML={{
          __html: `
            try {
              const dark = localStorage.getItem('omnia-dark-mode');
              const contrast = localStorage.getItem('omnia-high-contrast');
              if (dark === 'true') {
                document.documentElement.classList.add('dark');
              }
              if (contrast === 'true') {
                document.documentElement.classList.add('high-contrast');
              }
            } catch (e) {}
          `
        }} />
      </head>
      <body className="font-sans antialiased">
        {children}
      </body>
    </html>
  )

  
}


