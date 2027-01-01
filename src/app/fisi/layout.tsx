import type { Metadata } from 'next';
import type { ReactNode } from 'react';

export const metadata: Metadata = {
  title: { absolute: 'FISI — Know your taxi. Pay your driver right. Save for him.' },
  description:
    'For taxi owners, households and anyone who pays people outside an office: record what comes in, what you pay and what you put away for them. No money moves through FISI.',
  alternates: { canonical: '/fisi' },
  openGraph: {
    type: 'website',
    url: '/fisi',
    title: 'FISI — for people who pay people',
    description: 'Know your taxi. Pay your driver right. Put something away for him.',
    siteName: 'FISI by SORMALITICS',
    images: [{ url: '/og-image.jpg', width: 1200, height: 630, alt: 'FISI by SORMALITICS' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'FISI — for people who pay people',
    description: 'Know your taxi. Pay your driver right. Put something away for him.',
    images: ['/twitter-image.jpg'],
  },
};

export default function FisiLayout({ children }: { children: ReactNode }) {
  return children;
}
