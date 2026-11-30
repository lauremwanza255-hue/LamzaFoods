import Link from 'next/link';
import { ArrowRight, Quote } from 'lucide-react';
import { testimonials } from '@/data/testimonials';

/** Customer testimonials with a reseller call to action. Renders nothing if the list is empty. */
export function Testimonials() {
  if (!testimonials.length) return null;
  return (
    <section aria-labelledby="testimonials-title" className="bg-[#f5f5f6] py-14 lg:py-[calc(30*var(--u))]">
      <div className="container-site">
        <div className="mx-auto max-w-[680px] text-center">
          <p className="eyebrow">Customer testimonials</p>
          <h2 id="testimonials-title" className="title-section mt-2 lg:mt-[calc(5*var(--u))]">
            Trusted by Small Businesses. Valued by Resellers.
          </h2>
        </div>

        <ul className="mt-10 grid gap-5 md:grid-cols-3 lg:mt-[calc(22*var(--u))] lg:gap-[calc(16*var(--u))]">
          {testimonials.map((t) => (
            <li key={t.name}>
              <figure className="flex h-full flex-col rounded-[4px] border border-line-strong/70 bg-white p-6 lg:p-[calc(18*var(--u))]">
                <Quote aria-hidden="true" className="size-8 text-green lg:size-[calc(26*var(--u))]" strokeWidth={1.5} />
                <blockquote className="mt-4 flex-1 font-display text-[17px] leading-[1.6] text-navy lg:mt-[calc(12*var(--u))] lg:text-[max(13px,calc(11.6*var(--u)))]">
                  <p>“{t.quote}”</p>
                </blockquote>
                <figcaption className="mt-6 border-t border-line pt-4 lg:mt-[calc(16*var(--u))] lg:pt-[calc(12*var(--u))]">
                  <span className="block text-[16px] font-semibold text-navy lg:text-[max(12.5px,calc(11*var(--u)))]">{t.name}</span>
                  <span className="block text-[15px] text-ink-2 lg:text-[max(12px,calc(10*var(--u)))]">{t.role}</span>
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>

        <div className="on-dark mt-10 flex flex-col items-center gap-5 rounded-[4px] bg-navy px-6 py-8 text-center text-white sm:flex-row sm:justify-between sm:text-left lg:mt-[calc(22*var(--u))] lg:px-[calc(28*var(--u))] lg:py-[calc(20*var(--u))]">
          <h3 className="font-display text-[22px] leading-tight lg:text-[calc(18*var(--u))]">Grow Your Business with Lamza Foods.</h3>
          <Link href="/become-a-partner?type=Home-based%20reseller" className="btn btn-primary">
            Become a Reseller
            <ArrowRight aria-hidden="true" className="btn-arrow" />
          </Link>
        </div>
      </div>
    </section>
  );
}
