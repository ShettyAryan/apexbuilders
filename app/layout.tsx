import type { Metadata, Viewport } from 'next'
import { Inter, Manrope } from 'next/font/google'

import './globals.css'

const _inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
})

const _manrope = Manrope({
  subsets: ['latin'],
  variable: '--font-manrope',
})

export const metadata: Metadata = {
  title: 'Apex Builders | Commercial & Residential Construction',
  description:
    'Apex Builders is a trusted construction company delivering quality commercial, residential, and infrastructure projects with precision and safety.',
}

export const viewport: Viewport = {
  themeColor: '#1F3A8A',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`${_inter.variable} ${_manrope.variable} font-sans antialiased`}>
        {children}
      </body>
    </html>
  )
}
