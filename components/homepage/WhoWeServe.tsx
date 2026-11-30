import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { segments } from '@/data/segments';
import { Icon } from '@/components/ui/Icon';

export function WhoWeServe() {
  return (
    <section aria-labelledby="serve-title" id="who-we-serve" className="bg-[#f5f5f6] py-14 lg:py-[calc(28*var(--u))]">
      <div className="container-site">
        <div className="mx-auto max-w-[680px] text-center lg:max-w-[calc(600*var(--u))]">
          <p className="eyebrow">Who we serve</p>
          <h2 id="serve-title" className="title-section mt-2 lg:mt-[calc(5*var(--u))]">
            Built for businesses that sell and cook African food
          </h2>
          <p className="mt-3 text-[16px] leading-[1.6] text-ink-2 lg:mt-[calc(8*var(--u))] lg:text-[max(12.5px,calc(11*var(--u)))]">
            Whether you run a neighbourhood African grocery or buy for a restaurant group, you need products your customers
            recognize, priced for resale and supplied consistently. Here’s how we aim to help.
          </p>
        </div>
        <ul className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 lg:mt-[calc(22*var(--u))] lg:grid-cols-4 lg:gap-[calc(14*var(--u))]">
          {segments.map((s) => (
            <li key={s.slug} className="flex flex-col rounded-[4px] border border-line-strong/70 bg-white p-6 lg:p-[calc(16*var(--u))]">
              <Icon name={s.icon} className="size-10 text-green lg:size-[calc(30*var(--u))]" strokeWidth={1.3} />
              <h3 className="mt-4 font-display text-[18px] font-bold leading-snug text-navy lg:mt-[calc(10*var(--u))] lg:text-[max(13px,calc(12.6*var(--u)))]">
                {s.name}
              </h3>
              <p className="mt-2 text-[16px] leading-[1.55] text-ink-2 lg:mt-[calc(6*var(--u))] lg:text-[max(12px,calc(10*var(--u)))] lg:leading-[1.5]">
                {s.summary}
              </p>
              <Link href={s.link.href} className="link-arrow mt-auto self-start pt-4 lg:pt-[calc(12*var(--u))]">
                {s.link.label}
                <ArrowRight aria-hidden="true" className="size-[1.2em]" />
              </Link>
            </li>
          ))}
        </ul>
        <div className="mt-10 flex flex-col items-center gap-4 text-center sm:flex-row sm:justify-center lg:mt-[calc(20*var(--u))]">
          <p className="text-[16px] text-ink-2 lg:text-[max(12.5px,calc(11*var(--u)))]">Not sure where you fit? Tell us about your business.</p>
          <Link href="/contact" className="btn btn-outline-dark btn-sm">
            Contact our team
          </Link>
        </div>
      </div>
    </section>
  );
}
