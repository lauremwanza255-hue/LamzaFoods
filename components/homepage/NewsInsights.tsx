import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { publishedArticles } from '@/data/news';

/**
 * News & Insights cards. Renders nothing until at least one article is published,
 * so the homepage never links to an article that does not exist.
 */
export function NewsInsights() {
  const items = publishedArticles().slice(0, 3);
  if (!items.length) return null;
  return (
    <section aria-labelledby="news-title" className="bg-white py-14 lg:py-[calc(28*var(--u))]">
      <div className="container-site">
        <div className="mx-auto max-w-[640px] text-center">
          <p className="eyebrow">News & insights</p>
          <h2 id="news-title" className="title-section mt-2 lg:mt-[calc(5*var(--u))]">
            Know the products, and the market
          </h2>
          <p className="mt-3 text-[16px] leading-[1.6] text-ink-2 lg:text-[max(12.5px,calc(11*var(--u)))]">
            Practical guides for retailers, chefs and anyone curious about traditional African ingredients.
          </p>
        </div>
        <ul className="mt-10 grid gap-6 md:grid-cols-3 lg:mt-[calc(20*var(--u))] lg:gap-[calc(16*var(--u))]">
          {items.map((a) => (
            <li key={a.slug}>
              <article className="group relative flex h-full flex-col overflow-hidden rounded-[4px] border border-line-strong/70 bg-white">
                <div className="relative aspect-[16/9] overflow-hidden bg-gray-soft">
                  <Image src={a.featuredImage.src} alt={a.featuredImage.alt} fill sizes="(min-width: 768px) 30vw, 100vw" className="object-cover transition-transform duration-300 group-hover:scale-[1.02]" />
                </div>
                <div className="flex flex-1 flex-col p-5 lg:p-[calc(14*var(--u))]">
                  <p className="eyebrow">{a.category}</p>
                  <h3 className="mt-2 font-display text-[18px] font-bold leading-snug text-navy lg:text-[max(13px,calc(12.6*var(--u)))]">
                    <Link href={`/news/${a.slug}`} className="after:absolute after:inset-0">
                      {a.title}
                    </Link>
                  </h3>
                  <p className="mt-2 hidden text-[16px] leading-[1.55] text-ink-2 sm:block lg:text-[max(12px,calc(10*var(--u)))]">{a.excerpt}</p>
                  <span aria-hidden="true" className="link-arrow mt-auto pt-4">
                    {a.cta ?? 'Read the article'}
                    <ArrowRight className="size-[1.2em]" />
                  </span>
                </div>
              </article>
            </li>
          ))}
        </ul>
        <div className="mt-10 text-center">
          <Link href="/news" className="btn btn-outline-dark btn-sm">
            View all articles
          </Link>
        </div>
      </div>
    </section>
  );
}
