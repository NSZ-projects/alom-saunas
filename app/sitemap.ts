import type { MetadataRoute } from 'next';

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://alomsaunas.com';

const sitemap = (): MetadataRoute.Sitemap => [
  { url: siteUrl, changeFrequency: 'monthly', priority: 1 },
];

export default sitemap;
