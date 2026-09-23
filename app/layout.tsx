import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import WhatsAppFloatingButton from '@/components/whatsapp-floating-button'
import SiteAnalytics from '@/components/site-analytics'
import './globals.css'

export const metadata: Metadata = {
  title: 'HIFU Nairobi | Fibroids, Adenomyosis & CZF Care',
  description: 'Non-invasive, uterus-preserving HIFU care for uterine fibroids and adenomyosis, plus CZF focused ultrasound care for selected cervical conditions in Nairobi.',
  generator: 'v0.app',
}

export const viewport: Viewport = {
  colorScheme: 'light',
  themeColor: '#e7aa8d',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="bg-background">
      <head>
        <link rel="dns-prefetch" href="//yiyuan.cn-nb1.rains3.com" />
        <link rel="preconnect" href="https://yiyuan.cn-nb1.rains3.com" crossOrigin="anonymous" />
      </head>
      <body className="font-sans antialiased">
        {children}
        <WhatsAppFloatingButton />
        <SiteAnalytics />
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
