import type { NewsArticle, NewsCategory } from '@/types/content';

export const newsCategories: NewsCategory[] = ['Product Guides', 'For Retailers', 'Food & Culture', 'Company Updates'];

/**
 * News & Insights. Only `published` articles appear on the live site (and on the homepage).
 * The three entries below are the articles planned in the homepage content brief. They are
 * drafts with no body yet: write each article, add its content and photo, then set
 * status to 'published'. Drafts render only in `next dev` or with SHOW_DRAFT_CONTENT=true.
 */
export const articles: NewsArticle[] = [
  {
    id: 'n-001',
    slug: 'african-dried-fish-guide',
    title: 'Kapenta, Usipa and Chambo: How Popular African Dried Fish Differ',
    category: 'Product Guides',
    excerpt:
      'These three fish can look alike on a shelf. Learn where each comes from, how they differ in size and flavour, and how they are traditionally cooked, so you can stock and label them correctly.',
    content: [],
    featuredImage: {
      src: '/images/products/dried-usipa-photo.webp',
      alt: 'Small silver dried usipa from Lake Malawi heaped in a woven basket',
      width: 552,
      height: 448,
    },
    publishedAt: '2026-12-01',
    author: 'Lamza Foods',
    status: 'draft',
    cta: 'Read the Guide',
    targetKeyword: 'African dried fish types',
  },
  {
    id: 'n-002',
    slug: 'sourcing-african-food-canada',
    title: 'Sourcing African Food Products for Your Canadian Store: A Practical Checklist',
    category: 'For Retailers',
    excerpt:
      'Before you add African dried fish or other imported staples, check labelling, import documents, storage needs and supplier terms. This checklist covers the questions to ask any supplier, including us.',
    content: [],
    featuredImage: {
      src: '/images/products/cassava-flour-photo.webp',
      alt: 'White cassava flour heaped in a woven basket',
      width: 552,
      height: 448,
    },
    publishedAt: '2026-12-01',
    author: 'Lamza Foods',
    status: 'draft',
    cta: 'Read the Checklist',
    targetKeyword: 'sourcing African food products Canada',
  },
  {
    id: 'n-003',
    slug: 'smoked-catfish-west-african-cooking',
    title: 'How Smoked Catfish Is Used in West African Cooking',
    category: 'Food & Culture',
    excerpt:
      'Smoked catfish gives egusi, okra soup and pepper soup their depth. Here’s how cooks prepare it, which dishes rely on it, and what to look for when buying it.',
    content: [],
    featuredImage: {
      src: '/images/products/smoked-catfish-photo.webp',
      alt: 'Smoked catfish curled into rings in a woven basket',
      width: 552,
      height: 448,
    },
    publishedAt: '2026-12-01',
    author: 'Lamza Foods',
    status: 'draft',
    cta: 'Read the Article',
    targetKeyword: 'smoked catfish',
  },
];

export const showDrafts = () => process.env.SHOW_DRAFT_CONTENT === 'true' || process.env.NODE_ENV === 'development';

export const visibleArticles = () =>
  articles
    .filter((a) => a.status === 'published' || showDrafts())
    .sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));

export const publishedArticles = () => articles.filter((a) => a.status === 'published');

export const articleBySlug = (slug: string) => visibleArticles().find((a) => a.slug === slug);
