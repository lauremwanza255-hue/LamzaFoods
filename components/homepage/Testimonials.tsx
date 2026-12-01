import Link from 'next/link';
import { ArrowRight, Quote } from 'lucide-react';
import { testimonials } from '@/data/testimonials';

const initials = (name: string) =>
  name
    .split(/\s+/)
    .map((w) => w[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

/**
 * Customer testimonials. Each card has a navy header (brand pattern, initials, name, role)
 * and a white quote panel with a green accent; the middle card is raised for rhythm on desktop.
 */
export function Testimonials() {
  if (!testimonials.length) return null;
  return (
    <section aria-labelledby="testimonials-title" className="relative overflow-hidden bg-[#f5f5f6] py-14 lg:py-[calc(32*var(--u))]">
      <div className="container-site relative">
        <div className="mx-auto max-w-[680px] text-center">
          <p className="eyebrow">Customer testimonials</p>
          <h2 id="testimonials-title" className="title-section mt-2 lg:mt-[calc(5*var(--u))]">
            Trusted by Small Businesses. Valued by Resellers.
          </h2>
          <span aria-hidden="true" className="rule-green mx-auto mt-4 lg:mt-[calc(10*var(--u))]" />
        </div>

        <ul className="mt-10 grid gap-6 md:grid-cols-3 md:items-start lg:mt-[calc(24*var(--u))] lg:gap-[calc(18*var(--u))]">
          {testimonials.map((t, i) => (
            <li key={t.name} className={i === 1 ? 'md:-mt-0 lg:-translate-y-[calc(10*var(--u))]' : ''}>
              <figure className="group flex h-full flex-col overflow-hidden rounded-md bg-white shadow-[0_10px_30px_rgba(26,36,83,0.12)] ring-1 ring-navy/10 transition-transform duration-200 hover:-translate-y-1">
                {/* Navy header */}
                <figcaption className="on-dark relative isolate flex items-center gap-4 overflow-hidden bg-navy px-6 py-5 text-white lg:px-[calc(18*var(--u))] lg:py-[calc(14*var(--u))]">
                  <span aria-hidden="true" className="bg-brand-pattern absolute inset-0 -z-10 opacity-[0.14]" />
                  <span
                    aria-hidden="true"
                    className="flex size-12 shrink-0 items-center justify-center rounded-full bg-green font-display text-[18px] font-bold ring-4 ring-white/15 lg:size-[calc(40*var(--u))] lg:text-[calc(15*var(--u))]"
                  >
                    {initials(t.name)}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block font-display text-[18px] font-bold leading-tight lg:text-[max(14px,calc(13.6*var(--u)))]">{t.name}</span>
                    <span className="mt-0.5 block text-[14px] text-white/80 lg:text-[max(11.5px,calc(9.8*var(--u)))]">{t.role}</span>
                  </span>
                  <Quote aria-hidden="true" className="size-9 shrink-0 fill-green-light/25 text-green-light lg:size-[calc(28*var(--u))]" strokeWidth={1.4} />
                </figcaption>
                {/* Quote */}
                <blockquote className="relative flex-1 border-l-4 border-green px-6 py-6 lg:px-[calc(18*var(--u))] lg:py-[calc(16*var(--u))]">
                  <p className="font-display text-[17px] leading-[1.65] text-navy lg:text-[max(13px,calc(11.6*var(--u)))]">“{t.quote}”</p>
                </blockquote>
              </figure>
            </li>
          ))}
        </ul>

        <div className="on-dark relative isolate mt-12 flex flex-col items-center gap-5 overflow-hidden rounded-md bg-navy px-6 py-8 text-center text-white sm:flex-row sm:justify-between sm:text-left lg:mt-[calc(26*var(--u))] lg:px-[calc(28*var(--u))] lg:py-[calc(20*var(--u))]">
          <span aria-hidden="true" className="bg-brand-pattern absolute inset-y-0 right-0 -z-10 w-1/2 opacity-[0.12] [mask-image:linear-gradient(to_right,transparent,black_60%)]" />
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
