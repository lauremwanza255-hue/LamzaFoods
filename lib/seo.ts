import type { Metadata } from 'next';
import { site } from '@/data/site';
import { indexingEnabled, showClaim } from '@/lib/config';
import type { Product } from '@/types/content';

export function pageMetadata({
  title,
  description,
  path,
  image = '/images/og/lamza-foods-og.jpg',
  type = 'website',
  noindex = false,
}: {
  title: string;
  description: string;
  path: string;
  image?: string;
  type?: 'website' | 'article';
  /** Keep thin or placeholder pages out of search results. */
  noindex?: boolean;
}): Metadata {
  const url = `${site.url}${path}`;
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title,
      description,
      url,
      siteName: site.name,
      type,
      locale: 'en_CA',
      images: [{ url: image, width: 1200, height: 630, alt: site.name }],
    },
    twitter: { card: 'summary_large_image', title, description, images: [image] },
    robots: indexingEnabled && !noindex ? { index: true, follow: true } : { index: false, follow: true },
  };
}

export function organizationJsonLd() {
  const sameAs = site.social.map((s) => s.url).filter(Boolean);
  const { email, phone } = site.contact;
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: site.name,
    // Lamza Foods is a trade name. Once the subsidiary is registered, set legalName to it and
    // add parentOrganization: { '@type': 'Organization', name: 'Lamza Global Holdings Inc.' }.
    legalName: site.legalName,
    url: site.url,
    logo: `${site.url}/brand/logo-primary.png`,
    ...(showClaim(email) ? { email: email.value } : {}),
    ...(phone && showClaim(phone) ? { telephone: phone.value } : {}),
    ...(sameAs.length ? { sameAs } : {}),
  };
}

export function websiteJsonLd() {
  return { '@context': 'https://schema.org', '@type': 'WebSite', name: site.name, url: site.url };
}

/** Product markup without price, availability or ratings (none are published). */
export function productJsonLd(p: Product) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: p.name,
    description: p.shortDescription,
    brand: { '@type': 'Brand', name: site.name },
    url: `${site.url}/products/${p.slug}`,
    ...(p.primaryImage ? { image: `${site.url}${p.primaryImage.src}` } : {}),
    ...(p.countryOfOrigin && showClaim(p.countryOfOrigin) ? { countryOfOrigin: { '@type': 'Country', name: p.countryOfOrigin.value } } : {}),
  };
}

export function breadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((it, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: it.name,
      item: `${site.url}${it.path}`,
    })),
  };
}
