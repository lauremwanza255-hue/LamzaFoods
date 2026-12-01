import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { primaryCta } from '@/data/site';

export function HeroSection() {
  return (
    <section aria-labelledby="hero-title" className="on-dark relative isolate overflow-hidden bg-navy text-white">
      {/* Photography: right side on desktop, fading into the navy ground behind the headline */}
      <div className="relative aspect-[4/3] w-full sm:aspect-[16/8] lg:absolute lg:inset-y-0 lg:right-0 lg:aspect-auto lg:w-[78%]">
        <Image
          src="/images/hero/lamza-hero-banner.webp"
          alt="Dried salted chambo and smoked catfish in woven baskets beside sacks of flour, baobab powder, hibiscus and soybeans, and boxes of mangoes, pineapples and okra"
          fill
          priority
          sizes="(min-width: 1024px) 78vw, 100vw"
          className="object-cover object-[82%_75%] sm:object-right [mask-image:linear-gradient(to_bottom,black_82%,transparent)] lg:[mask-image:linear-gradient(to_right,transparent_0%,rgba(0,0,0,0.6)_14%,black_32%)]"
        />
      </div>
      <div className="container-site relative pb-12 pt-2 lg:pt-0 lg:flex lg:min-h-[calc(367*var(--u))] lg:items-center lg:pb-0">
        <div className="max-w-[580px] lg:max-w-[calc(430*var(--u))] lg:py-[calc(28*var(--u))]">
          <p className="eyebrow">African foods, sourced for Canadian shelves</p>
          <h1
            id="hero-title"
            className="mt-3 font-display text-[clamp(1.95rem,6.6vw,2.6rem)] font-bold leading-[1.12] tracking-[-0.012em] lg:mt-[calc(10*var(--u))] lg:text-[calc(33*var(--u))] lg:leading-[1.14]"
          >
            Wholesale African dried fish and foods for Canadian businesses
            <span aria-hidden="true" className="text-green-light lg:text-green">.</span>
          </h1>
          <span aria-hidden="true" className="rule-green mt-5 lg:mt-[calc(14*var(--u))]" />
          <p className="mt-5 max-w-[48ch] text-[16px] leading-[1.6] text-white/90 lg:mt-[calc(14*var(--u))] lg:max-w-[calc(390*var(--u))] lg:text-[max(13px,calc(12*var(--u)))] lg:leading-[1.6]">
            Lamza Foods supplies traditional African foods, from dried and smoked fish to cassava flour and baobab powder, for
            grocery stores, distributors and restaurants in Canada. Tell us what your customers ask for, and we’ll send you a
            wholesale quote.
          </p>
          <div className="mt-7 flex flex-col gap-3 sm:flex-row lg:mt-[calc(20*var(--u))] lg:gap-[calc(14*var(--u))]">
            <Link href={primaryCta.href} className="btn btn-primary">
              {primaryCta.label}
              <ArrowRight aria-hidden="true" className="btn-arrow" />
            </Link>
            <Link href="/products" className="btn btn-outline-light">
              View our products
              <ArrowRight aria-hidden="true" className="btn-arrow" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
