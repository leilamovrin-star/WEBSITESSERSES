import { MetadataRoute } from 'next';

export default function sitemap(): MetadataRoute.Sitemap {
  const base = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000';
  return [
    { url: `${base}/`, priority: 1.0, changeFrequency: 'weekly' },
    { url: `${base}/calculators`, priority: 0.8, changeFrequency: 'monthly' },
    { url: `${base}/glossary`, priority: 0.8, changeFrequency: 'monthly' },
  ];
}