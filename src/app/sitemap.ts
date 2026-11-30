import type { MetadataRoute } from 'next';
import { articles } from '@/lib/help/content';
import { SITE_URL } from '@/lib/site';
import { COUNTRY_PAGES } from '@/lib/payroll/countryPages';

export const dynamic = 'force-static';

const PAGES: [string, number][] = [
  ['/', 1.0], ['/pricing', 0.9], ['/schools', 0.9], ['/pricing/ifrs16', 0.8], ['/services', 0.8], ['/store', 0.8], ['/fisi', 0.8],
  ['/about', 0.6], ['/contact', 0.6], ['/careers', 0.4], ['/help', 0.7],
  ['/legal/privacy', 0.3], ['/legal/terms', 0.3], ['/legal/cookies', 0.3],
  ['/legal/refunds', 0.3], ['/legal/dpa', 0.3], ['/legal/paia', 0.3],
];

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...PAGES.map(([path, priority]) => ({ url: `${SITE_URL}${path}`, priority })),
    // Country payroll pages — the searches people make when ready to buy.
    { url: `${SITE_URL}/payroll`, priority: 0.8 },
    ...COUNTRY_PAGES.map(c => ({ url: `${SITE_URL}/payroll/${c.slug}`, priority: 0.8 })),
    ...articles.map(a => ({ url: `${SITE_URL}/help/${a.slug}`, priority: 0.5 })),
  ];
}
