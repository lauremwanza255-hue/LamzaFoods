import type { Metadata } from 'next';
import Image from 'next/image';
import { PageBanner } from '@/components/ui/PageBanner';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { FeatureGrid } from '@/components/sections/FeatureGrid';
import { CtaBand } from '@/components/sections/CtaBand';
import { DraftNotice } from '@/components/sections/DraftNotice';
import { StatisticsGrid } from '@/components/homepage/StatisticsGrid';
import { pageMetadata } from '@/lib/seo';

export const metadata: Metadata = pageMetadata({
  title: 'About Us',
  description:
    'Lamza Foods, operated by Lamza Global Holdings Inc., supplies traditional African dried fish and staples from Malawi, Mozambique and Zambia to Canadian businesses.',
  path: '/about',
});

export default function AboutPage() {
  return (
    <>
      <PageBanner
        eyebrow="About Lamza Foods"
        title="Rooted in Africa. Serving Canada."
        intro="Familiar food from home, on Canadian shelves."
        crumbs={[{ name: 'About Us', path: '/about' }]}
        image={{ src: '/images/agriculture/pineapple-harvest.webp', alt: '' }}
      />

      <section aria-labelledby="story" className="bg-white py-14 lg:py-[calc(48*var(--u))]">
        <div className="container-site grid items-center gap-10 lg:grid-cols-2 lg:gap-[calc(48*var(--u))]">
          <div>
            <SectionHeading id="story" eyebrow="Our story" title="Starting with the fish African kitchens rely on" />
            <div className="mt-5 space-y-4 text-[16px] leading-[1.7] text-ink-2">
              <p>
                Lamza Foods is operated by Lamza Global Holdings Inc. Our roots are in Africa, and our market is Canada. We
                started with dried and smoked fish from Malawi and Mozambique because they are everyday ingredients in many
                African kitchens, and we want them to be easy for Canadian stores and restaurants to stock.
              </p>
              <p>
                Our range now includes cassava flour, baobab powder and dried hibiscus flowers, also from Malawi, and dried caterpillars from Zambia.
                Over time, we plan to add more and serve buyers beyond Canada, growing only as fast as we can supply well.
              </p>
            </div>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-md">
            <Image src="/images/products/dried-usipa-photo.webp" alt="Small silver dried usipa from Lake Malawi heaped in a woven basket" fill sizes="(min-width: 1024px) 45vw, 100vw" className="object-cover" />
          </div>
        </div>
      </section>

      <section aria-labelledby="figures" className="on-dark bg-navy py-14 text-white lg:py-[calc(40*var(--u))]">
        <div className="container-site grid items-center gap-10 lg:grid-cols-[1fr_1.2fr]">
          <div>
            <p className="eyebrow">Where our products come from</p>
            <h2 id="figures" className="title-section mt-2 lg:text-[calc(25*var(--u))]">Sourcing from six African countries</h2>
            <p className="mt-4 max-w-[52ch] text-[16px] leading-[1.7] text-white/88">
              We source from Malawi, Mozambique, Zambia, the Democratic Republic of the Congo, the Republic of the Congo and
              Tanzania. Chambo, usipa, smoked catfish, cassava flour, baobab powder and fruit, moringa, hibiscus, tamarind paste and our fresh produce come from Malawi, kapenta from
              Mozambique and dried caterpillars from Zambia.
            </p>
          </div>
          <StatisticsGrid />
        </div>
      </section>

      <section aria-labelledby="mission" className="bg-gray-soft/60 py-14 lg:py-[calc(48*var(--u))]">
        <div className="container-site">
          <DraftNotice>mission, vision and values are proposed drafts for Lamza Foods to approve.</DraftNotice>
          <div className="grid gap-6 md:grid-cols-2">
            <article className="rounded-md border-t-4 border-green bg-white p-7">
              <h2 id="mission" className="eyebrow">Our mission</h2>
              <p className="mt-3 font-display text-[20px] leading-[1.45] text-navy">
                To make the traditional African foods our customers grew up with easy for Canadian businesses to stock, with
                clear product details and honest answers about what we can supply.
              </p>
            </article>
            <article className="rounded-md border-t-4 border-navy bg-white p-7">
              <h2 className="eyebrow">Our vision</h2>
              <p className="mt-3 font-display text-[20px] leading-[1.45] text-navy">
                A trusted supplier of African staples in Canada, and in time beyond, growing only as fast as we can supply well.
              </p>
            </article>
          </div>
        </div>
      </section>

      <section aria-labelledby="values" className="bg-white py-14 lg:py-[calc(48*var(--u))]">
        <div className="container-site">
          <SectionHeading id="values" eyebrow="How we work" title="What buyers can expect from us" />
          <div className="mt-10">
            <FeatureGrid
              items={[
                { icon: 'fish', title: 'Familiar products', body: 'The fish and staples your customers grew up with, under the names they use.' },
                { icon: 'tag', title: 'Plain dealing', body: 'Clear product details, honest answers on sourcing and quotes before commitment.' },
                { icon: 'clipboard-check', title: 'Trade-first', body: 'Built for buyers who order by the case: quotes, lead times and consistency.' },
                { icon: 'sprout', title: 'Room to grow', body: 'Fish first, with flours, powders and more alongside, adding products as demand is proven.' },
              ]}
              columns={4}
            />
          </div>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
