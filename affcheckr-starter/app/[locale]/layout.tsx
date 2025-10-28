import '../globals.css'
import Nav from '../../components/Nav'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'AffCheckr — Affiliate Link Auditor & Disclosure Generator',
  description: 'Scan pages for broken or non-tracking affiliate links and generate platform-ready disclosures.',
}

export default function RootLayout({
  children, params
}: { children: React.ReactNode, params: { locale: 'en'|'es'|'de' } }) {
  const { locale } = params
  return (
    <html lang={locale}>
      <body>
        <Nav locale={locale} />
        <main className="container py-8">{children}</main>
      </body>
    </html>
  )
}
