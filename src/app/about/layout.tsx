import type { Metadata } from 'next';
import { pageMeta } from '@/lib/seo';
import type { ReactNode } from 'react';

export const metadata: Metadata = pageMeta({
  path: '/about',
  title: 'About',
  description: 'Made in Johannesburg, for Africa: invoicing, payroll for your country, accounting and financial statements on one ledger, built by AlloBTeQ (Pty) Ltd.',
});

export default function Layout({ children }: { children: ReactNode }) {
  return children;
}
