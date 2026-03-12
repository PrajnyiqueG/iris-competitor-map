import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import './globals.css'

export const metadata: Metadata = {
  title: 'IRIS Competitor Intelligence Map',
  description: 'Interactive map of AI orchestration and automation competitors — built by IRIS, the AI labor automation platform.',
  keywords: 'AI orchestration, automation, competitors, IRIS, AI agents, workflow automation',
  openGraph: {
    title: 'IRIS Competitor Intelligence Map',
    description: 'Explore 24+ competitors in AI orchestration, RPA, and labor automation',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
