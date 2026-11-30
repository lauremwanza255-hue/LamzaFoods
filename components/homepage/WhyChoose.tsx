import { reasons } from '@/data/site';
import { showItem } from '@/lib/config';
import { Icon } from '@/components/ui/Icon';

export function WhyChoose() {
  const items = reasons.filter(showItem);
  return (
    <section aria-labelledby="why-title" className="bg-white py-14 lg:pb-[calc(26*var(--u))] lg:pt-[calc(24*var(--u))]">
      <div className="container-site">
        <div className="text-center">
          <p className="eyebrow">Why Lamza Foods</p>
          <h2 id="why-title" className="title-section mt-2 lg:mt-[calc(5*var(--u))]">
            A focused supplier for African food buyers
          </h2>
        </div>
        <ul className="mt-10 grid grid-cols-1 gap-8 sm:grid-cols-2 md:grid-cols-3 lg:mt-[calc(18*var(--u))] lg:grid-cols-5 lg:gap-0">
          {items.map((b, i) => (
            <li
              key={b.title}
              className={`flex gap-4 sm:flex-col sm:items-center sm:gap-0 sm:px-4 sm:text-center lg:px-[calc(12*var(--u))] ${
                i > 0 ? 'lg:border-l lg:border-line-strong' : ''
              }`}
            >
              <Icon name={b.icon} className="size-10 shrink-0 text-green lg:size-[calc(30*var(--u))]" strokeWidth={1.25} />
              <div>
                <h3 className="font-display text-[17px] font-bold leading-tight text-navy sm:mt-3 lg:mt-[calc(9*var(--u))] lg:text-[max(12.5px,calc(11*var(--u)))]">
                  {b.title}
                </h3>
                <p className="mt-1.5 text-[16px] leading-[1.5] text-ink-2 lg:mt-[calc(6*var(--u))] lg:text-[max(11.5px,calc(9.6*var(--u)))] lg:leading-[1.45]">
                  {b.description}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
