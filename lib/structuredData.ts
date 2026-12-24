import { absoluteUrl, SITE_DESCRIPTION, SITE_NAME } from './site.ts';

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

export function websiteJsonLd(base: URL) {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': absoluteUrl('/#website', base),
    url: absoluteUrl('/', base),
    name: SITE_NAME,
    description: SITE_DESCRIPTION,
    inLanguage: 'en',
  };
}

export function breadcrumbJsonLd(items: readonly BreadcrumbItem[], base: URL) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.label,
      ...(item.href && { item: absoluteUrl(item.href, base) }),
    })),
  };
}

export function serializeJsonLd(data: object): string {
  return JSON.stringify(data).replace(/</g, '\\u003c');
}
