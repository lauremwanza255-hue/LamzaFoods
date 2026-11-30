import { companyStats } from '@/data/site';
import { products } from '@/data/products';
import { showClaim } from '@/lib/config';
import { Icon } from '@/components/ui/Icon';

/** Figures confirmed by Lamza Foods (30 Nov 2026). The product count follows the live catalogue. */
export function StatisticsGrid({ className = '' }: { className?: string }) {
  const stats = companyStats(products.length).filter((s) => showClaim(s.value));
  if (!stats.length) return null;
  return (
    <dl className={`grid grid-cols-1 gap-6 min-[400px]:grid-cols-3 lg:gap-x-[calc(14*var(--u))] ${className}`}>
      {stats.map((s) => (
        <div key={s.heading} className="flex flex-col">
          <dt className="flex items-center gap-2 text-[14px] leading-tight text-white lg:gap-[calc(6*var(--u))] lg:text-[max(11px,calc(9.4*var(--u)))]">
            <Icon name={s.icon} className="size-5 shrink-0 text-green-light lg:size-[calc(16*var(--u))]" />
            {s.heading}
          </dt>
          <dd>
            <span className="mt-2 block font-display text-[28px] leading-none text-green-light lg:mt-[calc(6*var(--u))] lg:text-[calc(21*var(--u))]">
              {s.value.value}
            </span>
            <span className="mt-1.5 block text-[14px] leading-tight text-white/85 lg:mt-[calc(5*var(--u))] lg:text-[max(11px,calc(9.4*var(--u)))]">
              {s.caption}
            </span>
          </dd>
        </div>
      ))}
    </dl>
  );
}
