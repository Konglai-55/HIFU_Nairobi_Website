import { assetUrl } from '@/lib/assets'
import { CLINIC_NAME, SITE_URL } from '@/lib/contact'
import type { Metadata, Viewport } from 'next'
import { preconnect } from 'react-dom'
import WhatsAppFloatingButton from '@/components/whatsapp-floating-button'
import SiteAnalytics from '@/components/site-analytics'
import './globals.css'

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${CLINIC_NAME} | Fibroids, Adenomyosis & CZF Care`,
    template: `%s | ${CLINIC_NAME}`,
  },
  description: 'Non-invasive, uterus-preserving HIFU care for uterine fibroids and adenomyosis, plus CZF focused ultrasound care for selected cervical conditions in Nairobi.',
  applicationName: CLINIC_NAME,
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
  const assetOrigin = new URL(assetUrl('/'), SITE_URL).origin
  if (assetOrigin !== SITE_URL) preconnect(assetOrigin)

  return (
    <html lang="en" className="bg-background">
      <body className="font-sans antialiased">
        {children}
        <WhatsAppFloatingButton />
        <SiteAnalytics />
      </body>
    </html>
  )
}
