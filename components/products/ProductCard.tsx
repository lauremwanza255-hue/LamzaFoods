import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, MapPin } from 'lucide-react';
import type { Product } from '@/types/content';
import { showClaim } from '@/lib/config';
import { PhotoPlaceholder } from './PhotoPlaceholder';

export function ProductCard({
  product,
  sizes = '(min-width: 1024px) 21vw, (min-width: 640px) 30vw, 46vw',
  headingLevel = 'h3',
  priority,
  showDescription = true,
}: {
  product: Product;
  sizes?: string;
  headingLevel?: 'h2' | 'h3';
  priority?: boolean;
  showDescription?: boolean;
}) {
  const H = headingLevel;
  const origin = showClaim(product.countryOfOrigin) ? product.countryOfOrigin!.value : null;
  return (
    <article className={`group relative flex h-full overflow-hidden ${showDescription ? 'max-sm:flex-row sm:flex-col' : 'flex-col'} rounded-[4px] border border-line-strong/70 bg-white shadow-[0_1px_2px_rgba(26,36,83,0.06)] transition-shadow duration-200 hover:shadow-[0_6px_18px_rgba(26,36,83,0.10)]`}>
      <div
        className={`relative overflow-hidden bg-gray-soft ${
          showDescription ? 'max-sm:min-h-[160px] max-sm:w-[38%] max-sm:shrink-0 sm:aspect-[552/448]' : 'aspect-[552/448]'
        }`}
      >
        {product.primaryImage ? (
          <Image
            src={product.primaryImage.src}
            alt={product.primaryImage.alt}
            fill
            sizes={sizes}
            priority={priority}
            className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
          />
        ) : (
          <PhotoPlaceholder />
        )}
      </div>
      <div className="flex flex-1 flex-col px-4 pb-4 pt-3.5 lg:px-[calc(12*var(--u))] lg:pb-[calc(12*var(--u))] lg:pt-[calc(10*var(--u))]">
        {origin && (
          <p className="flex items-center gap-1 text-[13px] font-semibold uppercase tracking-[0.03em] text-[var(--brand-green-text)] lg:text-[max(11.5px,calc(9.4*var(--u)))]">
            <MapPin aria-hidden="true" className="size-[1.1em]" strokeWidth={2} />
            <span>
              <span className="sr-only">Origin: </span>
              {origin}
            </span>
          </p>
        )}
        <H className="mt-1 font-display text-[17px] font-bold leading-[1.22] tracking-[-0.01em] text-navy lg:text-[max(13px,calc(12.4*var(--u)))]">
          <Link href={`/products/${product.slug}`} className="after:absolute after:inset-0 focus-visible:outline-none">
            {product.name}
          </Link>
        </H>
        {showDescription && (
          <p className="mt-2 text-[15px] leading-[1.5] text-ink-2 lg:mt-[calc(6*var(--u))] lg:text-[max(12px,calc(10*var(--u)))] lg:leading-[1.5]">
            {product.shortDescription}
          </p>
        )}
        <span className="link-arrow mt-auto pt-3 lg:pt-[calc(10*var(--u))]" aria-hidden="true">
          {product.linkLabel}
          <ArrowRight className="size-[1.2em]" />
        </span>
      </div>
      {/* keyboard focus ring for the whole card */}
      <span aria-hidden="true" className="pointer-events-none absolute inset-0 rounded-[4px] ring-green ring-offset-2 group-has-[:focus-visible]:ring-[3px]" />
    </article>
  );
}
