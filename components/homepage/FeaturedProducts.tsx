import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { categories, products } from '@/data/products';
import { ProductCard } from '@/components/products/ProductCard';

/** Two labelled rows of four: dried and smoked fish; flours, powders and more. */
export function FeaturedProducts() {
  const featured = products.filter((p) => p.featured);
  const fish = featured.filter((p) => p.category === 'dried-fish');
  const staples = featured.filter((p) => p.category !== 'dried-fish').slice(0, 4);
  const grid = 'mt-3 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:mt-[calc(8*var(--u))] lg:gap-[calc(14*var(--u))]';
  return (
    <section aria-labelledby="products-title" className="bg-white py-14 lg:pb-[calc(26*var(--u))] lg:pt-[calc(26*var(--u))]">
      <div className="container-site">
        <div className="mx-auto max-w-[680px] text-center lg:max-w-[calc(640*var(--u))]">
          <p className="eyebrow">Our products</p>
          <h2 id="products-title" className="title-section mt-2 lg:mt-[calc(5*var(--u))]">
            Traditional African dried fish and staples
          </h2>
          <p className="mt-3 text-[16px] leading-[1.6] text-ink-2 lg:mt-[calc(8*var(--u))] lg:text-[max(12.5px,calc(11*var(--u)))]">
            Dried and smoked fish, flours and powders, baobab, hibiscus and tamarind, fresh produce and specialty foods, all
            available wholesale. Request a quote for current pack sizes.
          </p>
        </div>

        <p className="eyebrow mt-10 lg:mt-[calc(22*var(--u))]">Dried and smoked fish</p>
        <ul className={grid}>
          {fish.map((p) => (
            <li key={p.slug}>
              <ProductCard product={p} />
            </li>
          ))}
        </ul>

        <p className="eyebrow mt-10 lg:mt-[calc(20*var(--u))]">Staples, fruit and more</p>
        <ul className={grid}>
          {staples.map((p) => (
            <li key={p.slug}>
              <ProductCard product={p} />
            </li>
          ))}
        </ul>

        <nav aria-label="Product categories" className="mt-10 lg:mt-[calc(22*var(--u))]">
          <p className="text-center text-[15px] font-semibold text-navy lg:text-[max(12px,calc(10.6*var(--u)))]">Browse by category</p>
          <ul className="mt-3 flex flex-wrap justify-center gap-2">
            {categories.map((c) => (
              <li key={c.slug}>
                <Link
                  href={`/products/category/${c.slug}`}
                  className="inline-flex min-h-[40px] items-center gap-2 rounded-full border border-navy/15 bg-white px-4 text-[14px] font-semibold text-navy transition-colors hover:border-navy hover:bg-navy hover:text-white lg:text-[max(12px,calc(10.2*var(--u)))]"
                >
                  {c.navLabel}
                  <span className="rounded-full bg-gray-soft px-2 text-[12px] text-ink-2">{products.filter((p) => p.category === c.slug).length}</span>
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="mt-8 text-center lg:mt-[calc(16*var(--u))]">
          <Link href="/products" className="btn btn-primary">
            View all products
            <ArrowRight aria-hidden="true" className="btn-arrow" />
          </Link>
        </div>

        <p className="mt-6 text-center text-[16px] text-ink-2 lg:mt-[calc(14*var(--u))] lg:text-[max(12.5px,calc(11*var(--u)))]">
          Looking for an African staple we don’t carry yet?{' '}
          <Link href="/contact?subject=Product%20Inquiry" className="prose-link font-semibold">
            Tell us what your customers ask for
          </Link>
          .
        </p>
      </div>
    </section>
  );
}
