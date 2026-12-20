import type { MetadataRoute } from 'next';
import { COMPANY } from '@/data/company';
import { SAAS_PRODUCTS } from '@/data/saasProducts';

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${COMPANY.siteUrl}/`, lastModified: now, changeFrequency: 'weekly', priority: 1.0 },
    { url: `${COMPANY.siteUrl}/produits`, lastModified: now, changeFrequency: 'weekly', priority: 0.95 },
    { url: `${COMPANY.siteUrl}/societe`, lastModified: now, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${COMPANY.siteUrl}/partenaires`, lastModified: now, changeFrequency: 'monthly', priority: 0.75 },
    { url: `${COMPANY.siteUrl}/qui-sommes-nous`, lastModified: now, changeFrequency: 'monthly', priority: 0.75 },
    { url: `${COMPANY.siteUrl}/devis`, lastModified: now, changeFrequency: 'monthly', priority: 0.85 },
    { url: `${COMPANY.siteUrl}/mentions-legales`, lastModified: now, changeFrequency: 'yearly', priority: 0.3 },
  ];

  const productRoutes: MetadataRoute.Sitemap = SAAS_PRODUCTS.map((product) => ({
    url: `${COMPANY.siteUrl}/produits/${product.slug}`,
    lastModified: now,
    changeFrequency: 'weekly',
    priority: 0.9,
  }));

  return [...staticRoutes, ...productRoutes];
}
