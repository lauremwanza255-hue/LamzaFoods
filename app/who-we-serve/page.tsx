import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { PageBanner } from '@/components/ui/PageBanner';
import { Icon } from '@/components/ui/Icon';
import { FinalCta } from '@/components/homepage/FinalCta';
import { segments } from '@/data/segments';
import { pageMetadata } from '@/lib/seo';

export const metadata: Metadata = pageMetadata({
  title: 'Who We Serve',
  description:
    'Lamza Foods supplies African dried fish and staples to grocers, supermarkets, distributors and restaurants in Canada. Find out how we work with your type of business.',
  path: '/who-we-serve',
});

export default function WhoWeServePage() {
  return (
    <>
      <PageBanner
        eyebrow="Who we serve"
        title="Built for businesses that sell and cook African food"
        intro="Whether you run a neighbourhood African grocery or buy for a restaurant group, you need products your customers recognize, priced for resale and supplied consistently."
        crumbs={[{ name: 'Who We Serve', path: '/who-we-serve' }]}
        image={{ src: '/images/hero/lamza-hero-dried-fish-staples.webp', alt: '', position: 'object-[70%_50%]' }}
      />
      <section aria-label="Customer types" className="bg-white py-14 lg:py-[calc(44*var(--u))]">
        <div className="container-site">
          <ul className="grid gap-6 md:grid-cols-2">
            {segments.map((s) => (
              <li key={s.slug}>
                <article className="group relative flex h-full flex-col overflow-hidden rounded-md border border-line-strong bg-white transition-shadow hover:shadow-[0_8px_24px_rgba(26,36,83,0.1)]">
                  <div className="relative aspect-[16/7] overflow-hidden">
                    <Image src={s.image} alt="" fill sizes="(min-width: 768px) 45vw, 100vw" className="object-cover transition-transform duration-300 group-hover:scale-[1.02]" />
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <div className="flex items-center gap-3">
                      <Icon name={s.icon} className="size-7 text-green" />
                      <h2 className="font-display text-[21px] font-bold text-navy">
                        <Link href={`/who-we-serve/${s.slug}`} className="after:absolute after:inset-0">
                          {s.name}
                        </Link>
                      </h2>
                    </div>
                    <p className="mt-2 text-[16px] leading-[1.6] text-ink-2">{s.summary}</p>
                    <span aria-hidden="true" className="link-arrow mt-auto pt-5">
                      How we work with {s.shortName.toLowerCase()} <ArrowRight className="size-[1.2em]" />
                    </span>
                  </div>
                </article>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <FinalCta />
    </>
  );
}
