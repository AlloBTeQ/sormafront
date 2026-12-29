import type { Metadata } from 'next';
import { pageMeta, softwareLd, ld } from '@/lib/seo';
import LightPricing from '@/components/pricing/LightPricing';

export const metadata: Metadata = pageMeta({
  path: '/pricing',
  title: 'Pricing — Payroll & Accounting Plans',
  description: 'SORMALITICS plans — Starter, Professional, Business, Time and Practitioner, billed monthly or yearly. Prices are in South African rand; cards in other currencies are converted by your card provider.',
});

export default function PricingPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ld(softwareLd) }} />
      <LightPricing />
    </>
  );
}
