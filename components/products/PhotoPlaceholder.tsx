import Image from 'next/image';

/**
 * Shown where a product has no photograph yet. Branded and honest: no stand-in photo of a
 * different product. Replace by adding the real photo (see scripts/build-images.mjs).
 */
export function PhotoPlaceholder({ label = 'Photo coming soon' }: { label?: string }) {
  return (
    <div className="relative flex h-full w-full flex-col items-center justify-center gap-2 overflow-hidden bg-navy">
      <div aria-hidden="true" className="bg-brand-pattern absolute inset-0 opacity-[0.12]" />
      <Image src="/brand/brand-icon.svg" alt="" width={1396} height={800} unoptimized className="relative h-auto w-[34%] opacity-90" />
      <p className="relative text-[12px] font-semibold uppercase tracking-[0.04em] text-white/80">{label}</p>
    </div>
  );
}
