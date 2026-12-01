import type { Claim, Product, ProductCategory, ProductCategorySlug } from '@/types/content';

/**
 * Product catalogue. The first eight were confirmed on 30 November 2026; moringa powder, baobab fruit,
 * tamarind paste and fresh produce were added on 1 December 2026 (origins and copy to confirm).
 * (docs/content/Lamza_Foods_Homepage_Content.docx). Origins are confirmed.
 * African spices were dropped from the range.
 */
export const categories: ProductCategory[] = [
  {
    slug: 'dried-fish',
    name: 'Dried and Smoked Fish',
    navLabel: 'Dried & Smoked Fish',
    description: 'Chambo, usipa, kapenta and smoked catfish: the fish your customers already cook with, under the names they know.',
  },
  {
    slug: 'flours-powders',
    name: 'Flours and Powders',
    navLabel: 'Flours & Powders',
    description: 'Cassava flour, baobab powder and moringa powder for staples, drinks, sauces and baking.',
  },
  {
    slug: 'fruits-flowers',
    name: 'Dried Fruits, Flowers and Pastes',
    navLabel: 'Fruits, Flowers & Pastes',
    description: 'Whole baobab fruit, dried hibiscus flowers and tamarind paste for drinks, sauces and snacks.',
  },
  {
    slug: 'fresh-produce',
    name: 'Fresh Produce',
    navLabel: 'Fresh Produce',
    description: 'Mangoes, pineapples, okra and African eggplant (garden eggs).',
  },
  {
    slug: 'specialty-foods',
    name: 'Specialty Foods',
    navLabel: 'Specialty Foods',
    description: 'Traditional Southern African foods, including dried caterpillars from Zambia.',
  },
];

export const categoryBySlug = (slug: string) => categories.find((c) => c.slug === slug);

const img = (slug: string, alt: string) => ({ src: `/images/products/${slug}.webp`, alt, width: 552, height: 448 });
const origin = (country: string): Claim => ({ value: country, verified: true, source: 'Lamza Foods, 30 Nov 2026' });

const base = {
  gallery: [],
  ingredients: null,
  packagingOptions: null,
  storage: null,
  shelfLife: null,
  allergens: null,
  specifications: null,
  verifiedClaims: [],
  availability: 'available' as const,
  wholesale: true,
  featured: true,
  copyStatus: 'approved' as const,
};

const quoteLine = 'Available wholesale. Request a quote for current pack sizes, minimum order and lead time.';

/**
 * Seven confirmed products in homepage order. Copy comes from the content brief.
 * Leave ingredients, packaging, storage, shelf life and allergens null until confirmed;
 * product pages then say "Contact us for product specifications". Never add prices.
 */
export const products: Product[] = [
  {
    ...base,
    id: 'p-chambo',
    slug: 'dried-salted-chambo',
    name: 'Dried Salted Chambo',
    category: 'dried-fish',
    shortDescription:
      'Chambo is one of Malawi’s most valued fish. Salted and dried, it is cooked in stews and tomato-based relishes served with nsima.',
    fullDescription: [
      'Chambo is one of Malawi’s most valued fish. Salted and dried, it is cooked in stews and tomato-based relishes served with nsima.',
      quoteLine,
    ],
    primaryImage: img('dried-salted-chambo', 'Whole salted and dried chambo fish piled in a woven basket'),
    linkLabel: 'View dried chambo',
    countryOfOrigin: origin('Malawi'),
    seoTitle: 'Dried Salted Chambo from Malawi | Wholesale | Lamza Foods',
    seoDescription:
      'Wholesale dried salted chambo from Malawi for African grocers, distributors and restaurants in Canada. Request a quote from Lamza Foods.',
  },
  {
    ...base,
    id: 'p-usipa',
    slug: 'dried-usipa',
    name: 'Dried Usipa (Lake Malawi Sardines)',
    category: 'dried-fish',
    shortDescription:
      'Usipa are small sardines found only in Lake Malawi. Dried whole, they are fried crisp or simmered in a relish and eaten with nsima.',
    fullDescription: [
      'Usipa are small sardines found only in Lake Malawi. Dried whole, they are fried crisp or simmered in a relish and eaten with nsima.',
      quoteLine,
    ],
    primaryImage: img('dried-usipa-photo', 'Small silver dried usipa from Lake Malawi heaped in a woven basket'),
    linkLabel: 'View dried usipa',
    countryOfOrigin: origin('Malawi'),
    seoTitle: 'Dried Usipa (Lake Malawi Sardines) | Wholesale | Lamza Foods',
    seoDescription:
      'Wholesale dried usipa, the small sardines of Lake Malawi, for grocers, distributors and restaurants in Canada. Request a quote.',
  },
  {
    ...base,
    id: 'p-kapenta',
    slug: 'dried-kapenta',
    name: 'Dried Kapenta',
    category: 'dried-fish',
    shortDescription:
      'Kapenta are small freshwater sardines, popular in Zambia, Zimbabwe and Mozambique, where ours are caught. Dried whole, they are fried or stewed and eaten with nsima or sadza.',
    fullDescription: [
      'Kapenta are small freshwater sardines, popular in Zambia, Zimbabwe and Mozambique, where ours are caught. Dried whole, they are fried or stewed and eaten with nsima or sadza.',
      quoteLine,
    ],
    primaryImage: img('dried-kapenta', 'Small dried kapenta sardines filling a woven basket'),
    linkLabel: 'View dried kapenta',
    countryOfOrigin: origin('Mozambique'),
    seoTitle: 'Dried Kapenta from Mozambique | Wholesale | Lamza Foods',
    seoDescription: 'Wholesale dried kapenta from Mozambique for African grocers, distributors and restaurants in Canada. Request a quote.',
  },
  {
    ...base,
    id: 'p-catfish',
    slug: 'smoked-catfish',
    name: 'Smoked Catfish',
    category: 'dried-fish',
    shortDescription: 'Firm, smoky and full of flavour, smoked catfish deepens soups and stews such as egusi and pepper soup.',
    fullDescription: [
      'Firm, smoky and full of flavour, smoked catfish deepens soups and stews such as egusi and pepper soup.',
      quoteLine,
    ],
    primaryImage: img('smoked-catfish-photo', 'Smoked catfish curled into rings in a woven basket'),
    linkLabel: 'View smoked catfish',
    countryOfOrigin: origin('Malawi'),
    seoTitle: 'Smoked Catfish from Malawi | Wholesale | Lamza Foods',
    seoDescription: 'Wholesale smoked catfish from Malawi for African grocers, distributors and restaurants in Canada. Request a quote.',
  },
  {
    ...base,
    id: 'p-cassava',
    slug: 'cassava-flour',
    name: 'Cassava Flour',
    category: 'flours-powders',
    shortDescription: 'Milled from dried cassava root and used to make fufu, kondowole and other staple dishes.',
    fullDescription: ['Milled from dried cassava root and used to make fufu, kondowole and other staple dishes.', quoteLine],
    primaryImage: img('cassava-flour-photo', 'White cassava flour heaped in a woven basket'),
    linkLabel: 'View cassava flour',
    countryOfOrigin: origin('Malawi'),
    seoTitle: 'Cassava Flour from Malawi | Wholesale | Lamza Foods',
    seoDescription: 'Wholesale cassava flour from Malawi for fufu and kondowole, supplied to grocers and restaurants in Canada. Request a quote.',
  },
  {
    ...base,
    id: 'p-baobab',
    slug: 'baobab-powder',
    name: 'Baobab Powder',
    category: 'flours-powders',
    shortDescription:
      'Made from the dried pulp of the baobab fruit, with a tart, citrus-like taste. Stirred into drinks, porridge and baking.',
    fullDescription: [
      'Made from the dried pulp of the baobab fruit, with a tart, citrus-like taste. Stirred into drinks, porridge and baking.',
      quoteLine,
    ],
    primaryImage: img('baobab-powder-photo', 'Beige baobab powder in a woven basket with a whole and a split baobab fruit'),
    linkLabel: 'View baobab powder',
    countryOfOrigin: origin('Malawi'),
    seoTitle: 'Baobab Powder from Malawi | Wholesale | Lamza Foods',
    seoDescription: 'Wholesale baobab powder from Malawi for grocers, distributors and food businesses in Canada. Request a quote.',
  },
  {
    ...base,
    id: 'p-moringa',
    slug: 'moringa-powder',
    name: 'Moringa Powder',
    category: 'flours-powders',
    shortDescription:
      'Dried, finely milled moringa leaves with an earthy, grassy taste, stirred into soups, sauces, porridge and drinks.',
    fullDescription: [
      'Dried, finely milled moringa leaves with an earthy, grassy taste, stirred into soups, sauces, porridge and drinks.',
      quoteLine,
    ],
    primaryImage: null,
    linkLabel: 'View moringa powder',
    countryOfOrigin: null, // origin to be confirmed by Lamza Foods
    featured: false,
    copyStatus: 'draft',
    seoTitle: 'Moringa Powder | Wholesale | Lamza Foods',
    seoDescription:
      'Wholesale moringa leaf powder for African grocers, distributors and food businesses in Canada. Request a quote from Lamza Foods.',
  },
  {
    ...base,
    id: 'p-baobab-fruit',
    slug: 'baobab-fruit',
    name: 'Baobab Fruit (Whole Pods)',
    category: 'fruits-flowers',
    shortDescription:
      'Whole baobab pods with the dry, chalky pulp and seeds still inside, before milling. The tangy pulp is eaten as a snack, soaked for drinks or ground into powder.',
    fullDescription: [
      'Whole baobab pods with the dry, chalky pulp and seeds still inside, before milling. The tangy pulp is eaten as a snack, soaked for drinks or ground into powder.',
      quoteLine,
    ],
    primaryImage: null,
    linkLabel: 'View baobab fruit',
    countryOfOrigin: null, // origin to be confirmed by Lamza Foods
    featured: false,
    copyStatus: 'draft',
    seoTitle: 'Whole Baobab Fruit | Wholesale | Lamza Foods',
    seoDescription:
      'Wholesale whole baobab fruit pods with pulp and seeds, for African grocers and food businesses in Canada. Request a quote.',
  },
  {
    ...base,
    id: 'p-hibiscus',
    slug: 'dried-hibiscus-flowers',
    name: 'Dried Hibiscus Flowers',
    category: 'fruits-flowers',
    shortDescription:
      'Deep red dried hibiscus flowers, known as zobo, bissap or sorrel, steeped to make a tart, refreshing drink served hot or cold.',
    fullDescription: [
      'Deep red dried hibiscus flowers, known as zobo, bissap or sorrel, steeped to make a tart, refreshing drink served hot or cold.',
      'Often brewed with ginger, cloves or pineapple peel and sweetened to taste.',
      quoteLine,
    ],
    primaryImage: img('dried-hibiscus-flowers', 'Dried deep red hibiscus flowers heaped in a woven basket'),
    linkLabel: 'View dried hibiscus flowers',
    countryOfOrigin: origin('Malawi'),
    seoTitle: 'Dried Hibiscus Flowers from Malawi | Wholesale | Lamza Foods',
    seoDescription:
      'Wholesale dried hibiscus flowers from Malawi for zobo and bissap drinks, supplied to African grocers, distributors and restaurants in Canada. Request a quote.',
  },
  {
    ...base,
    id: 'p-tamarind',
    slug: 'tamarind-paste',
    name: 'Tamarind Paste',
    category: 'fruits-flowers',
    shortDescription:
      'Thick, sour-sweet paste made from tamarind pulp, used to add tang to stews, sauces, chutneys and drinks.',
    fullDescription: [
      'Thick, sour-sweet paste made from tamarind pulp, used to add tang to stews, sauces, chutneys and drinks.',
      quoteLine,
    ],
    primaryImage: null,
    linkLabel: 'View tamarind paste',
    countryOfOrigin: null, // origin to be confirmed by Lamza Foods
    featured: false,
    copyStatus: 'draft',
    seoTitle: 'Tamarind Paste | Wholesale | Lamza Foods',
    seoDescription:
      'Wholesale tamarind paste for African grocers, distributors and restaurants in Canada. Request a quote from Lamza Foods.',
  },
  {
    ...base,
    id: 'p-mango',
    slug: 'fresh-mangoes',
    name: 'Fresh Mangoes',
    category: 'fresh-produce',
    shortDescription:
      'Sweet, juicy mangoes, packed in cartons for retail and foodservice.',
    fullDescription: [
      'Sweet, juicy mangoes, packed in cartons for retail and foodservice.',
      'Availability is seasonal; ask us about current supply.',
      quoteLine,
    ],
    primaryImage: img('fresh-mangoes', 'Ripe mangoes packed in a cardboard carton'),
    linkLabel: 'View fresh mangoes',
    countryOfOrigin: null, // origin to be confirmed by Lamza Foods
    featured: false,
    copyStatus: 'draft',
    seoTitle: 'Fresh Mangoes | Wholesale | Lamza Foods',
    seoDescription:
      'Wholesale fresh mangoes for grocers, distributors and restaurants in Canada. Ask Lamza Foods about seasonal availability.',
  },
  {
    ...base,
    id: 'p-pineapple',
    slug: 'fresh-pineapples',
    name: 'Fresh Pineapples',
    category: 'fresh-produce',
    shortDescription:
      'Whole pineapples with their crowns, packed in cartons for retail and foodservice.',
    fullDescription: [
      'Whole pineapples with their crowns, packed in cartons for retail and foodservice.',
      'Availability is seasonal; ask us about current supply.',
      quoteLine,
    ],
    primaryImage: img('fresh-pineapples', 'Whole pineapples with green crowns in a carton'),
    linkLabel: 'View fresh pineapples',
    countryOfOrigin: null, // origin to be confirmed by Lamza Foods
    featured: false,
    copyStatus: 'draft',
    seoTitle: 'Fresh Pineapples | Wholesale | Lamza Foods',
    seoDescription:
      'Wholesale fresh pineapples for grocers, distributors and restaurants in Canada. Ask Lamza Foods about seasonal availability.',
  },
  {
    ...base,
    id: 'p-okra',
    slug: 'fresh-okra',
    name: 'Fresh Okra',
    category: 'fresh-produce',
    shortDescription:
      'Tender green okra pods for okra soup, stews and sauces.',
    fullDescription: [
      'Tender green okra pods for okra soup, stews and sauces.',
      'Availability is seasonal; ask us about current supply.',
      quoteLine,
    ],
    primaryImage: img('fresh-okra', 'Fresh green okra pods in a carton'),
    linkLabel: 'View fresh okra',
    countryOfOrigin: null, // origin to be confirmed by Lamza Foods
    featured: false,
    copyStatus: 'draft',
    seoTitle: 'Fresh Okra | Wholesale | Lamza Foods',
    seoDescription:
      'Wholesale fresh okra for African grocers, distributors and restaurants in Canada. Ask Lamza Foods about availability.',
  },
  {
    ...base,
    id: 'p-eggplant',
    slug: 'african-eggplant',
    name: 'African Eggplant (Garden Eggs)',
    category: 'fresh-produce',
    shortDescription:
      'Small, round, slightly bitter African eggplants, known as garden eggs, eaten raw or cooked into stews and sauces.',
    fullDescription: [
      'Small, round, slightly bitter African eggplants, known as garden eggs, eaten raw or cooked into stews and sauces.',
      'Availability is seasonal; ask us about current supply.',
      quoteLine,
    ],
    primaryImage: null,
    linkLabel: 'View African eggplant',
    countryOfOrigin: null, // origin to be confirmed by Lamza Foods
    featured: false,
    copyStatus: 'draft',
    seoTitle: 'African Eggplant (Garden Eggs) | Wholesale | Lamza Foods',
    seoDescription:
      'Wholesale African eggplant (garden eggs) for African grocers and restaurants in Canada. Ask Lamza Foods about availability.',
  },
  {
    ...base,
    id: 'p-caterpillars',
    slug: 'dried-caterpillars',
    name: 'Dried Caterpillars',
    category: 'specialty-foods',
    shortDescription:
      'Sourced from Zambia, dried caterpillars are a traditional food across Southern Africa, fried with onion and tomato or added to stews.',
    fullDescription: [
      'Sourced from Zambia, dried caterpillars are a traditional food across Southern Africa, fried with onion and tomato or added to stews.',
      quoteLine,
    ],
    primaryImage: img('dried-caterpillars-photo', 'Dried caterpillars from Zambia piled in a woven basket'),
    linkLabel: 'View dried caterpillars',
    countryOfOrigin: origin('Zambia'),
    seoTitle: 'Dried Caterpillars from Zambia | Wholesale | Lamza Foods',
    seoDescription: 'Wholesale dried caterpillars from Zambia, a traditional Southern African food, for specialty grocers in Canada. Request a quote.',
  },
];

export const productBySlug = (slug: string) => products.find((p) => p.slug === slug);
export const productsInCategory = (slug: ProductCategorySlug) => products.filter((p) => p.category === slug);
export const featuredProducts = () => products.filter((p) => p.featured);
export const relatedProducts = (product: Product, limit = 3) => {
  const same = products.filter((p) => p.category === product.category && p.slug !== product.slug);
  const others = products.filter((p) => p.category !== product.category);
  return [...same, ...others].slice(0, limit);
};

/** Old product URLs that now redirect (see next.config.ts). */
export const productRedirects: Record<string, string> = {
  'dried-smoked-catfish': 'smoked-catfish',
  'dried-lake-malawi-sardines-usipa': 'dried-usipa',
  'edible-dried-caterpillars': 'dried-caterpillars',
};
