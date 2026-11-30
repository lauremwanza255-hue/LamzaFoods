import type { Claim, Feature, NavItem, NavLink, Stat } from '@/types/content';

/**
 * Central company settings. Edit business information here, never inside components.
 * `verified: false` marks reference or draft content that Lamza Foods must confirm
 * before launch (see docs/CONTENT-VERIFICATION.md).
 */
export const site = {
  name: 'Lamza Foods',
  /** Lamza Foods is a trade name. Update once the subsidiary is registered. */
  legalName: 'Lamza Global Holdings Inc.',
  tagline: 'Familiar food from home, on Canadian shelves.',
  shortDescription:
    'Lamza Foods supplies traditional African foods, from dried and smoked fish to cassava flour and baobab powder, for grocery stores, distributors and restaurants in Canada.',
  footerBlurb:
    'Lamza Foods supplies traditional African dried fish and staple foods to grocers, distributors and restaurants in Canada. Lamza Foods is a trade name of Lamza Global Holdings Inc.',
  // Explicit URL first; on Vercel fall back to the project's production domain, then the deployment URL.
  url: (
    process.env.NEXT_PUBLIC_SITE_URL ||
    (process.env.VERCEL_PROJECT_PRODUCTION_URL && `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`) ||
    (process.env.VERCEL_URL && `https://${process.env.VERCEL_URL}`) ||
    'http://localhost:3000'
  ).replace(/\/$/, ''),
  logo: {
    primary: '/brand/logo-primary.svg',
    dark: '/brand/logo-dark.svg',
    icon: '/brand/brand-icon.svg',
    /** intrinsic ratio of the traced logo artwork */
    ratio: 4144 / 1144,
  },
  contact: {
    email: { value: 'contact.lamzafoods@gmail.com', verified: true, source: 'Lamza Foods, 30 Nov 2026' } as Claim,
    /** No real number yet (the reference showed a placeholder). Add it here and it appears everywhere. */
    phone: null as Claim | null,
    phoneHref: '',
    location: { value: 'Edmonton, Alberta, Canada', verified: false, source: 'previous site; confirm it should be public' } as Claim,
    locationLines: ['Edmonton, Alberta', 'Canada'],
    /** Business hours: add once confirmed, e.g. 'Monday to Friday, 9 am – 5 pm MT'. */
    hours: null as Claim | null,
    /** No street address has been supplied, so no map is shown. */
    streetAddress: null as Claim | null,
  },
  /**
   * Social profiles, in footer order. Paste the full profile URL for each account
   * (e.g. https://www.instagram.com/yourhandle). An icon appears only when its URL is set,
   * and every URL is also added to the Organization structured data (sameAs).
   */
  social: [
    { name: 'Facebook', url: 'https://www.facebook.com/lamzafoods/' as string | null },
    { name: 'TikTok', url: 'https://www.tiktok.com/@lamzafoods' as string | null },
    { name: 'Instagram', url: 'https://www.instagram.com/lamzafoods/' as string | null },
    { name: 'LinkedIn', url: null as string | null }, // add the company page URL when it exists
  ],
  copyrightHolder: 'Lamza Global Holdings Inc.',
};

export const mainNav: NavItem[] = [
  { label: 'Home', href: '/' },
  { label: 'About Us', href: '/about' },
  {
    label: 'Products',
    href: '/products',
    children: [
      { label: 'All Products', href: '/products' },
      { label: 'Dried & Smoked Fish', href: '/products/category/dried-fish' },
      { label: 'Flours & Powders', href: '/products/category/flours-powders' },
      { label: 'Other Products', href: '/products/category/other-products' },
    ],
  },
  { label: 'Our Process', href: '/our-process' },
  { label: 'Who We Serve', href: '/who-we-serve' },
  { label: 'News & Insights', href: '/news' },
  { label: 'Contact Us', href: '/contact' },
];

/** Primary call to action used across the site. */
export const primaryCta = { label: 'Request a Wholesale Quote', short: 'Request a Quote', href: '/request-a-quote' };

export const footerColumns: { heading: string; links: NavLink[] }[] = [
  {
    heading: 'Products',
    links: [
      { label: 'All Products', href: '/products' },
      { label: 'Dried Salted Chambo', href: '/products/dried-salted-chambo' },
      { label: 'Dried Usipa', href: '/products/dried-usipa' },
      { label: 'Dried Kapenta', href: '/products/dried-kapenta' },
      { label: 'Smoked Catfish', href: '/products/smoked-catfish' },
      { label: 'Cassava Flour', href: '/products/cassava-flour' },
      { label: 'Baobab Powder', href: '/products/baobab-powder' },
      { label: 'Dried Caterpillars', href: '/products/dried-caterpillars' },
      { label: 'Dried Hibiscus Flowers', href: '/products/dried-hibiscus-flowers' },
    ],
  },
  {
    heading: 'Who We Serve',
    links: [
      { label: 'Grocers', href: '/who-we-serve/grocers' },
      { label: 'Supermarkets and Retailers', href: '/who-we-serve/retailers' },
      { label: 'Distributors and Resellers', href: '/who-we-serve/distributors' },
      { label: 'Restaurants and Caterers', href: '/who-we-serve/restaurants' },
    ],
  },
  {
    heading: 'Company',
    links: [
      { label: 'About Us', href: '/about' },
      { label: 'Our Process', href: '/our-process' },
      { label: 'News & Insights', href: '/news' },
      { label: 'Request a Quote', href: '/request-a-quote' },
      { label: 'Contact Us', href: '/contact' },
    ],
  },
];

/** Strip under the hero: what Lamza offers, in a phrase. Every line confirmed (30 Nov 2026). */
export const valuePropositions: Feature[] = [
  {
    icon: 'fish',
    title: 'Traditional Products',
    description: 'Chambo, usipa, kapenta and smoked catfish: the fish your customers already cook with, under the names they know.',
    verified: true,
  },
  {
    icon: 'tag',
    title: 'Clear Product Details',
    description: 'Each listing states the product, origin and form, so you can order without guesswork.',
    verified: true,
  },
  {
    icon: 'clipboard-check',
    title: 'Trade-Ready Service',
    description: 'Wholesale quotes, case quantities and lead times are agreed upfront, before you place an order.',
    verified: true,
  },
  {
    icon: 'sprout',
    title: 'A Growing Range',
    description: 'Dried fish, cassava flour, baobab powder, dried caterpillars and hibiscus flowers today, with more African staples to come.',
    verified: true,
  },
];

/**
 * Why Choose Lamza Foods: what each benefit means in practice. Reasons 2 and 3 depend on
 * open questions (documentation on request; team heritage) and are marked unverified.
 */
export const reasons: Feature[] = [
  {
    icon: 'shopping-basket',
    title: 'Products with built-in demand',
    description: 'We carry foods that African households in Canada already know and cook. You’re stocking familiar staples, not testing an unknown line.',
    verified: true,
  },
  {
    icon: 'shield-check',
    title: 'Food safety you can check',
    description: 'Every product we bring in must meet Canadian food import and labelling rules. Ask for the documentation behind any product before you order.',
    verified: false,
  },
  {
    icon: 'users',
    title: 'We know who buys this food',
    description: 'Our team has roots in the communities that cook with these ingredients. We can advise on the products, names and pack types your shoppers look for.',
    verified: false,
  },
  {
    icon: 'message-circle',
    title: 'Straight answers from real people',
    description: 'You deal directly with the people who source the product. Questions about orders, timing or substitutions get a clear, honest reply.',
    verified: true,
  },
  {
    icon: 'link',
    title: 'Sourcing built for the long term',
    description: 'We’re building lasting relationships with producers so that supply grows more consistent over time. If something changes, we’ll tell you before it affects your order.',
    verified: true,
  },
];

/** About section figures, confirmed by Lamza Foods on 30 November 2026. */
export const companyStats = (productCount: number): Stat[] => [
  {
    icon: 'users',
    heading: 'Direct partnerships',
    value: { value: '10+', verified: true, source: 'Lamza Foods, 30 Nov 2026' },
    caption: 'with producers and suppliers',
  },
  {
    icon: 'package',
    heading: 'Products',
    value: { value: String(productCount), verified: true, source: 'live catalogue count' },
    caption: 'in our wholesale range',
  },
  {
    icon: 'globe',
    heading: 'Sourcing countries',
    value: { value: '3', verified: true, source: 'Malawi, Mozambique, Zambia' },
    caption: 'Malawi, Mozambique and Zambia',
  },
];

/** How ordering works (shown until three genuine testimonials exist). */
export const orderingSteps = [
  { title: 'Tell us what you need', body: 'Send the products, approximate volumes and your location using our quote form.' },
  // Add the typical reply time once confirmed, e.g. "usually within two business days".
  { title: 'Get a clear quote', body: 'We reply with pricing, pack sizes, minimum order and lead time.' },
  { title: 'Place your order', body: 'Confirm quantities and delivery details, and we keep you updated until it arrives.' },
];

export const businessTypes = [
  'Retailer',
  'Wholesaler',
  'Distributor',
  'Importer',
  'Exporter',
  'Restaurant',
  'Hospitality business',
  'Supermarket',
  'Home-based reseller',
  'Other',
] as const;

export const inquirySubjects = [
  'General Inquiry',
  'Product Inquiry',
  'Wholesale Inquiry',
  'Distribution',
  'Partnership',
  'Export',
  'Other',
] as const;

export const contactMethods = ['Email', 'Phone', 'Either'] as const;

export const orderVolumes = [
  'Sample / trial order',
  'Under 500 kg per month',
  '500 kg – 2 tonnes per month',
  'Over 2 tonnes per month',
  'Not sure yet',
] as const;
