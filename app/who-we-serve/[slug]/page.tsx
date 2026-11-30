import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowRight } from 'lucide-react';
import { PageBanner } from '@/components/ui/PageBanner';
import { ProductCard } from '@/components/products/ProductCard';
import { FinalCta } from '@/components/homepage/FinalCta';
import { segmentBySlug, segments } from '@/data/segments';
import { products } from '@/data/products';
import { pageMetadata } from '@/lib/seo';

export const dynamicParams = false;

export function generateStaticParams() {
  return segments.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const s = segmentBySlug(slug);
  if (!s) return {};
  return pageMetadata({ title: `${s.name} | Who We Serve`, description: s.summary, path: `/who-we-serve/${s.slug}` });
}

export default async function SegmentPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const s = segmentBySlug(slug);
  if (!s) notFound();
  return (
    <>
      <PageBanner
        eyebrow="Who we serve"
        title={s.name}
        intro={s.summary}
        crumbs={[
          { name: 'Who We Serve', path: '/who-we-serve' },
          { name: s.shortName, path: `/who-we-serve/${s.slug}` },
        ]}
        image={{ src: s.image, alt: '' }}
      >
        <Link href={s.link.href} className="btn btn-primary mt-7">
          {s.link.label}
          <ArrowRight aria-hidden="true" className="btn-arrow" />
        </Link>
      </PageBanner>
      <section aria-labelledby="help" className="bg-white py-14 lg:py-[calc(44*var(--u))]">
        <div className="container-site">
          <h2 id="help" className="title-section lg:text-[calc(25*var(--u))]">How we aim to help</h2>
          <ul className="mt-8 grid gap-8 md:grid-cols-3">
            {s.howWeHelp.map((h) => (
              <li key={h.title} className="border-t-2 border-green pt-5">
                <h3 className="font-display text-[19px] font-bold text-navy">{h.title}</h3>
                <p className="mt-2 text-[16px] leading-[1.6] text-ink-2">{h.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <section aria-labelledby="range" className="bg-gray-soft/60 py-12 lg:py-[calc(36*var(--u))]">
        <div className="container-site">
          <h2 id="range" className="title-section">Our range</h2>
          <ul className="mt-6 grid grid-cols-1 gap-4 min-[360px]:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
            {products.map((p) => (
              <li key={p.slug}>
                <ProductCard product={p} showDescription={false} />
              </li>
            ))}
          </ul>
        </div>
      </section>
      <FinalCta />
    </>
  );
}
