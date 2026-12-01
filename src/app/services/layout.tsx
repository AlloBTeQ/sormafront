import type { Metadata } from 'next';
import { pageMeta } from '@/lib/seo';
import type { ReactNode } from 'react';

export const metadata: Metadata = pageMeta({
  path: '/services',
  title: 'Features — Payroll, Invoicing, Accounting, AFS & WhatsApp',
  description: 'Every SORMALITICS module: accounting and AFS (IFRS for SMEs or full IFRS), payroll for your country, invoices, statements and payslips on WhatsApp, agreements, IFRS 16 leases, and plans for practices, schools and co-operatives — on one ledger.',
});

export default function Layout({ children }: { children: ReactNode }) {
  return children;
}
