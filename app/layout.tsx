import type { Metadata } from 'next'
import { Inter, Bebas_Neue } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' })
const bebas = Bebas_Neue({ weight: '400', subsets: ['latin'], variable: '--font-bebas' })

export const metadata: Metadata = {
  title: 'FIFA World Cup 2026 — Watch Live | ShemarooMe Pro',
  description: 'Subscribe to ShemarooMe Pro on Etisalat and watch all 64 FIFA World Cup 2026 matches live. AED 3.25/day.',
  openGraph: {
    title: 'Watch FIFA World Cup 2026 Live',
    description: 'ShemarooMe Pro — AED 3.25/day via Etisalat',
    type: 'website',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${bebas.variable}`}>
      <body className="bg-navy text-white antialiased">{children}</body>
    </html>
  )
}
