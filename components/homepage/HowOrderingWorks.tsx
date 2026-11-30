import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { orderingSteps, primaryCta } from '@/data/site';

/** Shown in the testimonials position until three genuine, approved customer quotes exist. */
export function HowOrderingWorks() {
  return (
    <section aria-labelledby="ordering-title" className="bg-[#eef6ef] py-14 lg:py-[calc(28*var(--u))]">
      <div className="container-site">
        <div className="text-center">
          <p className="eyebrow">How ordering works</p>
          <h2 id="ordering-title" className="title-section mt-2 lg:mt-[calc(5*var(--u))]">
            From first enquiry to first delivery
          </h2>
        </div>
        <ol className="relative mt-10 grid gap-8 md:grid-cols-3 lg:mt-[calc(20*var(--u))] lg:gap-[calc(28*var(--u))]">
          {orderingSteps.map((s, i) => (
            <li key={s.title} className="relative flex gap-4 md:flex-col md:items-center md:gap-0 md:text-center">
              {i < orderingSteps.length - 1 && (
                <span aria-hidden="true" className="absolute left-[23px] top-12 h-[calc(100%-8px)] w-px bg-green/40 md:hidden" />
              )}
              <span className="relative flex size-12 shrink-0 items-center justify-center rounded-full bg-green font-display text-[18px] font-bold text-white lg:size-[calc(38*var(--u))] lg:text-[calc(15*var(--u))]">
                {i + 1}
              </span>
              <div>
                <h3 className="font-display text-[18px] font-bold leading-snug text-navy md:mt-3 lg:mt-[calc(10*var(--u))] lg:text-[max(13px,calc(12.6*var(--u)))]">
                  {s.title}
                </h3>
                <p className="mt-1.5 text-[16px] leading-[1.55] text-ink-2 md:mx-auto md:max-w-[34ch] lg:mt-[calc(6*var(--u))] lg:text-[max(12px,calc(10.2*var(--u)))]">
                  {s.body}
                </p>
              </div>
            </li>
          ))}
        </ol>
        <div className="mt-10 text-center lg:mt-[calc(20*var(--u))]">
          <Link href={primaryCta.href} className="btn btn-primary">
            {primaryCta.label}
            <ArrowRight aria-hidden="true" className="btn-arrow" />
          </Link>
        </div>
      </div>
    </section>
  );
}
