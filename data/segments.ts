import type { IconName } from '@/types/content';
import type { businessTypes } from '@/data/site';

/**
 * Who We Serve: four customer types from the homepage content brief (30 Nov 2026).
 * Copy describes what Lamza aims to do; it does not claim existing customers or networks.
 */
export type Segment = {
  slug: 'grocers' | 'retailers' | 'distributors' | 'restaurants';
  name: string;
  shortName: string;
  icon: IconName;
  summary: string;
  link: { label: string; href: string };
  /** Business type preselected on the quote form. */
  businessType: (typeof businessTypes)[number];
  howWeHelp: { title: string; body: string }[];
  image: string;
};

export const segments: Segment[] = [
  {
    slug: 'grocers',
    name: 'African and International Grocers',
    shortName: 'Grocers',
    icon: 'store',
    summary:
      'Your shoppers know exactly which fish they want, and they notice when it’s missing. We supply traditional dried fish under familiar names, with quotes sized to a single store.',
    link: { label: 'Request a quote', href: '/request-a-quote?type=Retailer' },
    businessType: 'Retailer',
    howWeHelp: [
      { title: 'Familiar names', body: 'Chambo, usipa, kapenta and smoked catfish, listed under the names your shoppers use.' },
      { title: 'Quotes sized to one store', body: 'Tell us your volumes and we quote for what a single shop actually moves.' },
      { title: 'Clear product details', body: 'Each product states its origin and form, so you can answer customer questions.' },
    ],
    image: '/images/products/dried-usipa-photo.webp',
  },
  {
    slug: 'retailers',
    name: 'Supermarkets and Specialty Retailers',
    shortName: 'Supermarkets and Retailers',
    icon: 'shopping-cart',
    summary:
      'World-food aisles need products that are clearly described and easy for new shoppers to understand. We provide plain product information and can discuss pack and labelling requirements.',
    link: { label: 'Discuss retail supply', href: '/request-a-quote?type=Supermarket' },
    businessType: 'Supermarket',
    howWeHelp: [
      { title: 'Plain product information', body: 'Product, origin and form stated clearly for buyers and shoppers new to these foods.' },
      { title: 'Packs and labelling', body: 'Tell us your pack and labelling requirements and we will discuss what we can supply.' },
      { title: 'Documentation on request', body: 'Ask for the documentation behind any product before you order.' },
    ],
    image: '/images/products/cassava-flour-photo.webp',
  },
  {
    slug: 'distributors',
    name: 'Wholesalers, Distributors and Resellers',
    shortName: 'Distributors and Resellers',
    icon: 'truck',
    summary:
      'You need a source you can resell with confidence, on clear terms, with room to grow volumes. We quote by volume and are open to distribution partnerships in regions we don’t yet reach.',
    link: { label: 'Explore a partnership', href: '/become-a-partner' },
    businessType: 'Distributor',
    howWeHelp: [
      { title: 'Quotes by volume', body: 'Pricing, pack sizes, minimum order and lead time agreed before you commit.' },
      { title: 'Distribution partnerships', body: 'Open to partners who want to carry our range in regions we don’t yet reach.' },
      { title: 'Advance notice', body: 'If supply changes, we tell you before it affects your order.' },
    ],
    image: '/images/hero/lamza-hero-dried-fish-staples.webp',
  },
  {
    slug: 'restaurants',
    name: 'Restaurants and Caterers',
    shortName: 'Restaurants and Caterers',
    icon: 'chef-hat',
    summary:
      'Your dishes depend on ingredients that taste the way your guests remember. We supply smoked catfish, chambo, usipa, kapenta and cassava flour in quantities quoted to your kitchen.',
    link: { label: 'Request a foodservice quote', href: '/request-a-quote?type=Restaurant' },
    businessType: 'Restaurant',
    howWeHelp: [
      { title: 'Kitchen-sized quantities', body: 'Quotes based on what your kitchen uses, not a fixed catalogue size.' },
      { title: 'Ingredients your guests know', body: 'Smoked catfish for egusi and pepper soup, chambo and usipa for relishes, cassava flour for fufu.' },
      { title: 'Straight answers', body: 'Questions about timing or substitutions get a clear, honest reply.' },
    ],
    image: '/images/products/smoked-catfish-photo.webp',
  },
];

export const segmentBySlug = (slug: string) => segments.find((s) => s.slug === slug);
