import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, MapPin } from 'lucide-react';
import { StatisticsGrid } from './StatisticsGrid';

export function AboutSection() {
  return (
    <section aria-labelledby="about-title" className="on-dark relative bg-navy text-white">
      <div className="lg:grid lg:min-h-[calc(340*var(--u))] lg:grid-cols-[calc(446*var(--u))_1fr]">
        {/* Two photographs (processing and harvest), with the sourcing badge over the lower one */}
        <div className="relative lg:pl-[calc(49*var(--u))]">
          <div className="grid grid-cols-1 gap-1 sm:grid-cols-2 lg:h-full lg:grid-cols-1 lg:grid-rows-2 lg:gap-[calc(6*var(--u))]">
            <div className="relative aspect-[16/9] sm:aspect-[4/3] lg:aspect-auto">
              <Image
                src="/images/agriculture/fish-processing.webp"
                alt="Workers in hairnets, aprons and gloves preparing fish on stainless steel drying racks in a processing room"
                fill
                sizes="(min-width: 1024px) 39vw, (min-width: 640px) 50vw, 100vw"
                className="object-cover object-[60%_50%]"
              />
            </div>
            <div className="relative aspect-[16/9] sm:aspect-[4/3] lg:aspect-auto">
              <Image
                src="/images/agriculture/pineapple-harvest.webp"
                alt="Farm workers harvesting pineapples into woven baskets on a large pineapple farm"
                fill
                sizes="(min-width: 1024px) 39vw, (min-width: 640px) 50vw, 100vw"
                className="object-cover object-[50%_65%]"
              />
            </div>
          </div>
          <div className="relative mx-5 -mt-6 rounded-[4px] bg-green p-5 sm:mx-8 sm:max-w-[360px] lg:absolute lg:bottom-[calc(13*var(--u))] lg:left-[calc(30*var(--u))] lg:m-0 lg:w-[calc(176*var(--u))] lg:max-w-none lg:p-[calc(13*var(--u))]">
            <div className="flex items-start gap-3 lg:gap-[calc(8*var(--u))]">
              <MapPin aria-hidden="true" strokeWidth={1.5} className="mt-0.5 size-7 shrink-0 lg:size-[calc(22*var(--u))]" />
              <p className="text-[14px] font-semibold uppercase leading-[1.3] lg:text-[max(11.5px,calc(10*var(--u)))]">
                Sourced in Malawi, Mozambique and Zambia
              </p>
            </div>
            <p className="mt-3 text-[15px] leading-[1.5] lg:mt-[calc(8*var(--u))] lg:text-[max(11.5px,calc(9.8*var(--u)))] lg:leading-[1.45]">
              Fish, flours and hibiscus from Malawi, kapenta from Mozambique, caterpillars from Zambia.
            </p>
          </div>
        </div>

        <div className="container-site py-12 lg:m-0 lg:max-w-none lg:py-[calc(24*var(--u))] lg:pl-[calc(50*var(--u))] lg:pr-[calc(48*var(--u))]">
          <p className="eyebrow">About Lamza Foods</p>
          <h2 id="about-title" className="title-section mt-2 lg:mt-[calc(5*var(--u))] lg:text-[calc(23.5*var(--u))] lg:leading-[1.2]">
            Rooted in Africa. Serving Canada.
          </h2>
          <span aria-hidden="true" className="rule-green mt-4 lg:mt-[calc(10*var(--u))]" />
          <p className="mt-4 max-w-[62ch] text-[16px] leading-[1.6] text-white/88 lg:mt-[calc(10*var(--u))] lg:max-w-[calc(400*var(--u))] lg:text-[max(11.5px,calc(10*var(--u)))] lg:leading-[1.55]">
            Lamza Foods is operated by Lamza Global Holdings Inc. Our roots are in Africa, and our market is Canada. We started
            with dried and smoked fish from Malawi and Mozambique because they are everyday ingredients in many African kitchens,
            and we want them to be easy for Canadian stores and restaurants to stock. Our range now includes cassava flour and
            baobab powder and dried hibiscus flowers, also from Malawi, and dried caterpillars from Zambia. Over time, we plan to add more and serve buyers
            beyond Canada, growing only as fast as we can supply well.
          </p>
          <p className="mt-5 font-display text-[22px] leading-snug text-green-light lg:mt-[calc(12*var(--u))] lg:text-[calc(16*var(--u))]">
            Familiar food from home, on Canadian shelves.
          </p>
          <StatisticsGrid className="mt-7 lg:mt-[calc(14*var(--u))]" />
          <Link href="/about" className="link-arrow mt-7 text-green-light lg:mt-[calc(14*var(--u))]">
            Read our story
            <ArrowRight aria-hidden="true" className="size-[1.2em]" />
          </Link>
        </div>
      </div>
    </section>
  );
}
