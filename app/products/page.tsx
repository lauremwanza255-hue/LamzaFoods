import type { Metadata } from 'next';
import { categories, products } from '@/data/products';
import { PageBanner } from '@/components/ui/PageBanner';
import { ProductCatalogue } from '@/components/products/ProductCatalogue';
import { CtaBand } from '@/components/sections/CtaBand';
import { pageMetadata } from '@/lib/seo';

export const metadata: Metadata = pageMetadata({
  title: 'African Food Products',
  description:
    'Wholesale African dried fish and staples from Malawi, Mozambique and Zambia: chambo, usipa, kapenta, smoked catfish, flours and powders, baobab fruit, hibiscus, tamarind paste, fresh produce and specialty foods.',
  path: '/products',
});

export default function ProductsPage() {
  return (
    <>
      <PageBanner
        eyebrow="Our products"
        title="Traditional African foods, supplied wholesale"
        intro="Dried and smoked fish, flours and powders, baobab, hibiscus and tamarind, fresh produce and specialty foods for Canadian grocers, distributors and restaurants. Request a quote for current pack sizes."
        crumbs={[{ name: 'Products', path: '/products' }]}
        image={{ src: '/images/products/dried-usipa-photo.webp', alt: '' }}
      />
      <section aria-label="Product catalogue" className="bg-white py-12 lg:py-[calc(40*var(--u))]">
        <div className="container-site">
          <ProductCatalogue products={products} categories={categories} />
        </div>
      </section>
      <CtaBand
        title="Need a product you don’t see?"
        body="Our catalogue is growing. Tell us what your customers are asking for and we will let you know what we can source."
        primary={{ label: 'Request a quote', href: '/request-a-quote' }}
        secondary={{ label: 'Contact us', href: '/contact' }}
      />
    </>
  );
}
