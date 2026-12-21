import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Cormorant_Garamond, Geist, Geist_Mono } from 'next/font/google'
import './globals.css'

const geist = Geist({ subsets: ['latin'], variable: '--font-geist' })
const geistMono = Geist_Mono({ subsets: ['latin'], variable: '--font-geist-mono' })
const cormorant = Cormorant_Garamond({ subsets: ['latin'], variable: '--font-cormorant', weight: ['400', '500', '600'], display: 'swap' })

export const metadata: Metadata = {
  title: 'LF Event Planner | Weddings & Event Coordination in Massachusetts',
  description: 'Thoughtful wedding planning, full-service coordination, and unforgettable celebrations in Massachusetts. Planning in English, Portuguese, and Spanish.',
  generator: 'v0.app',
  openGraph: {
    title: 'LF Event Planner | Weddings & Event Coordination',
    description: 'A day that feels like your story. Wedding planning and event coordination in Massachusetts.',
    type: 'website',
  },
}

export const viewport: Viewport = { colorScheme: 'light', themeColor: '#f8f6f1' }

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className="bg-background">
      <body className={`${geist.variable} ${geistMono.variable} ${cormorant.variable} antialiased`}>
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
