import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'r&d method cards — chloe wong',
  description: 'a research and design methodology tool for tech × design practitioners',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
