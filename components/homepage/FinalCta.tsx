import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { primaryCta } from '@/data/site';

export function FinalCta() {
  return (
    <section aria-labelledby="final-cta-title" className="on-dark relative isolate overflow-hidden bg-navy text-white">
      <div aria-hidden="true" className="bg-brand-pattern absolute inset-y-0 right-0 -z-10 w-1/2 opacity-[0.1] [mask-image:linear-gradient(to_right,transparent,black_60%)]" />
      <div className="container-site flex flex-col items-center gap-6 py-12 text-center lg:min-h-[calc(110*var(--u))] lg:flex-row lg:justify-between lg:gap-[calc(24*var(--u))] lg:py-[calc(22*var(--u))] lg:text-left">
        <div className="lg:max-w-[calc(520*var(--u))]">
          <h2 id="final-cta-title" className="font-display text-[26px] leading-tight lg:text-[calc(21*var(--u))]">
            Tell us what your customers are asking for
          </h2>
          <p className="mt-2 max-w-[60ch] text-[16px] leading-[1.6] text-white/90 lg:mt-[calc(8*var(--u))] lg:text-[max(12px,calc(10.4*var(--u)))]">
            Send us a few details about your business and the products you’re interested in. We’ll reply with pricing, pack
            options and lead times, and we’re happy to talk about longer-term supply or distribution.
          </p>
        </div>
        <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
          <Link href={primaryCta.href} className="btn btn-primary">
            {primaryCta.label}
            <ArrowRight aria-hidden="true" className="btn-arrow" />
          </Link>
          <Link href="/contact" className="btn btn-outline-light">
            Contact us
          </Link>
        </div>
      </div>
    </section>
  );
}
