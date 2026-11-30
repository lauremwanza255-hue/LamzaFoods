import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { products } from '@/data/products';
import { ProductCard } from '@/components/products/ProductCard';

/** Two labelled rows: dried and smoked fish; flours, powders and more (with a View All card). */
export function FeaturedProducts() {
  const fish = products.filter((p) => p.category === 'dried-fish');
  const staples = products.filter((p) => p.category !== 'dried-fish');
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
            Our chambo, usipa, smoked catfish, cassava flour and baobab powder come from Malawi, our kapenta from Mozambique,
            and our dried caterpillars from Zambia. Everything is available wholesale; request a quote for current pack sizes.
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

        <p className="eyebrow mt-10 lg:mt-[calc(20*var(--u))]">Flours, powders and more</p>
        <ul className={grid}>
          {staples.map((p) => (
            <li key={p.slug}>
              <ProductCard product={p} />
            </li>
          ))}
          <li>
            <Link
              href="/products"
              className="group flex h-full min-h-[180px] flex-col justify-between rounded-[4px] bg-navy p-5 text-white transition-colors hover:bg-navy-deep lg:p-[calc(16*var(--u))]"
            >
              <span className="font-display text-[20px] font-bold leading-tight lg:text-[calc(16*var(--u))]">
                See the full range
              </span>
              <span className="mt-4 text-[15px] leading-[1.5] text-white/85 lg:text-[max(12px,calc(10*var(--u)))]">
                Product details, origins and quote requests for every item we carry.
              </span>
              <span className="link-arrow mt-6 text-green-light">
                View all products
                <ArrowRight aria-hidden="true" className="size-[1.2em]" />
              </span>
            </Link>
          </li>
        </ul>

        <p className="mt-8 text-center text-[16px] text-ink-2 lg:mt-[calc(18*var(--u))] lg:text-[max(12.5px,calc(11*var(--u)))]">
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
