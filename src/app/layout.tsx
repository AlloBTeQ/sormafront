import type { Metadata, Viewport } from 'next';
import '@fontsource/outfit/400.css';
import '@fontsource/outfit/500.css';
import '@fontsource/outfit/600.css';
import '@fontsource/outfit/700.css';
import '@fontsource/outfit/800.css';
import '@fontsource/dm-mono/400.css';
import '@fontsource/dm-mono/500.css';
import './globals.css';
import { SormaliticsLayout } from '@/components/layout/SormaliticsLayout';
import { SITE_URL } from '@/lib/site';
import { organizationLd, websiteLd, ld } from '@/lib/seo';
import { Toaster } from 'sonner';
import { CookieBanner } from '@/components/legal/CookieBanner';
import { Analytics } from '@/components/legal/Analytics';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'Agreements, Payroll, Accounting & Financial Reporting Software — SORMALITICS',
    template: '%s | SORMALITICS',
  },
  description:
    'Made in Johannesburg for Africa. Invoicing, payroll for your country, accounting and IFRS financial statements on one ledger, with invoices, statements and payslips sent on WhatsApp. Start free.',
  applicationName: 'SORMALITICS',
  alternates: { canonical: '/' },
  robots: { index: true, follow: true },
  openGraph: {
    type: 'website',
    locale: 'en_ZA',
    alternateLocale: ['en_GB', 'en_US'],
    url: SITE_URL,
    siteName: 'SORMALITICS',
    title: 'SORMALITICS — Record it once. Report any day.',
    description: 'From the signed agreement to the AFS on one ledger, with invoices and payslips sent on WhatsApp. Made in Johannesburg for Africa.',
    images: [{ url: '/og-image.jpg', width: 1200, height: 630, alt: 'SORMALITICS' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'SORMALITICS',
    description: 'Invoicing, payroll, accounting and agreements in one place.',
    images: ['/twitter-image.jpg'],
  },
  icons: {
    icon: [{ url: '/favicon.ico', sizes: 'any' }, { url: '/icon.svg', type: 'image/svg+xml' }],
    apple: '/apple-touch-icon.png',
  },
  manifest: '/site.webmanifest',
  // Search Console token, set on Vercel. Unset: no tag.
  ...(process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION
    ? { verification: { google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION } }
    : {}),
};

export const viewport: Viewport = {
  themeColor: '#143152',
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-ZA">
      <body className="min-h-screen font-sans antialiased" suppressHydrationWarning>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ld([organizationLd, websiteLd]) }} />
        <SormaliticsLayout>{children}</SormaliticsLayout>
        <Toaster richColors position="top-center" />
        {/* Consent first, then analytics that reads it — both synced from the
            app (scripts/sync-from-app.mjs). Google Analytics loads only after
            the visitor accepts analytics cookies, and only when
            NEXT_PUBLIC_GA_ID is set on this Vercel project. */}
        <CookieBanner />
        <Analytics />
      </body>
    </html>
  );
}
