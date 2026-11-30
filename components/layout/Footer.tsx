import Link from 'next/link';
import { Clock, Facebook, Instagram, Linkedin, Mail, MapPin, Phone } from 'lucide-react';
import { footerColumns, site } from '@/data/site';
import { showClaim } from '@/lib/config';
import { BrandLogo } from './BrandLogo';

/** TikTok mark (Simple Icons, CC0). Lucide has no TikTok icon. */
function TikTok({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M12.53.02C13.84 0 15.14.01 16.44 0c.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z" />
    </svg>
  );
}

const socialIcons: Record<string, React.ComponentType<{ className?: string; strokeWidth?: number; 'aria-hidden'?: boolean | 'true' }>> = {
  Facebook,
  TikTok,
  Instagram,
  LinkedIn: Linkedin,
};

/** Social icons only for accounts that exist (a URL is set in data/site.ts). */
function SocialLinks() {
  const live = site.social.filter((s) => s.url);
  if (!live.length) return null;
  return (
    <ul className="mt-4 flex gap-3" aria-label="Social media">
      {live.map((s) => {
        const I = socialIcons[s.name];
        if (!I) return null;
        return (
          <li key={s.name}>
            <a
              href={s.url!}
              rel="noopener noreferrer"
              target="_blank"
              aria-label={`${site.name} on ${s.name}`}
              className="inline-flex size-10 items-center justify-center rounded-full bg-white text-navy transition-opacity hover:opacity-80"
            >
              <I aria-hidden="true" className="size-5" strokeWidth={2} />
            </a>
          </li>
        );
      })}
    </ul>
  );
}

const colHeading = 'text-[13px] font-semibold uppercase tracking-[0.02em] text-white lg:text-[max(11.5px,calc(10.4*var(--u)))]';
const linkCls =
  'flex min-h-[24px] w-fit items-center py-1.5 text-[15px] text-white/85 transition-colors hover:text-green-light lg:py-0 lg:text-[max(11.5px,calc(10*var(--u)))] lg:leading-[1.52]';

export function Footer() {
  const year = new Date().getFullYear();
  const { contact } = site;
  return (
    <footer className="on-dark border-t border-white/10 bg-navy text-white">
      <div className="container-site pt-12 lg:pt-[calc(24*var(--u))]">
        <div className="grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-3 lg:grid-cols-[calc(250*var(--u))_repeat(3,1fr)_calc(190*var(--u))] lg:gap-x-[calc(20*var(--u))]">
          <div className="col-span-2 sm:col-span-3 lg:col-span-1">
            <BrandLogo variant="dark" width="clamp(140px, calc(145 * var(--u)), 200px)" />
            <p className="mt-4 max-w-[46ch] text-[15px] leading-[1.55] text-white/90 lg:mt-[calc(10*var(--u))] lg:text-[max(11.5px,calc(10*var(--u)))] lg:leading-[1.45]">
              {site.footerBlurb}
            </p>
            <SocialLinks />
          </div>
          {footerColumns.map((col) => (
            <nav key={col.heading} aria-label={col.heading}>
              <h2 className={colHeading}>{col.heading}</h2>
              <ul className="mt-3 lg:mt-[calc(6*var(--u))]">
                {col.links.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className={linkCls}>
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
          <div className="col-span-2 sm:col-span-1">
            <h2 className={colHeading}>Contact</h2>
            <ul className="mt-3 space-y-3 text-[15px] text-white/85 lg:mt-[calc(8*var(--u))] lg:space-y-[calc(8*var(--u))] lg:text-[max(11.5px,calc(10*var(--u)))]">
              {showClaim(contact.location) && (
                <li className="flex gap-2.5">
                  <MapPin aria-hidden="true" className="mt-[2px] size-4 shrink-0 text-white" />
                  <address className="not-italic leading-[1.4]">
                    {contact.locationLines.map((l) => (
                      <span key={l} className="block">
                        {l}
                      </span>
                    ))}
                  </address>
                </li>
              )}
              {contact.phone && showClaim(contact.phone) && (
                <li className="flex items-center gap-2.5">
                  <Phone aria-hidden="true" className="size-4 shrink-0 text-white" />
                  <a href={contact.phoneHref} className="hover:text-green-light">
                    {contact.phone.value}
                  </a>
                </li>
              )}
              {showClaim(contact.email) && (
                <li className="flex items-center gap-2.5">
                  <Mail aria-hidden="true" className="size-4 shrink-0 text-white" />
                  <a href={`mailto:${contact.email.value}`} className="break-all hover:text-green-light">
                    {contact.email.value}
                  </a>
                </li>
              )}
              {contact.hours && showClaim(contact.hours) && (
                <li className="flex gap-2.5">
                  <Clock aria-hidden="true" className="mt-[2px] size-4 shrink-0 text-white" />
                  <span>{contact.hours.value}</span>
                </li>
              )}
            </ul>
          </div>
        </div>
        <div className="mt-10 flex flex-col gap-3 border-t border-white/10 py-5 text-[14px] text-white/80 sm:flex-row sm:items-center sm:justify-between lg:mt-[calc(16*var(--u))] lg:py-[calc(10*var(--u))] lg:text-[max(11px,calc(9.6*var(--u)))]">
          <p>
            © {year} {site.copyrightHolder}. All rights reserved.
          </p>
          <ul className="flex items-center">
            <li>
              <Link href="/privacy-policy" className="inline-flex min-h-[24px] items-center hover:text-green-light">
                Privacy Policy
              </Link>
            </li>
            <li aria-hidden="true" className="mx-4 h-4 w-px bg-white/50" />
            <li>
              <Link href="/terms-of-use" className="inline-flex min-h-[24px] items-center hover:text-green-light">
                Terms of Use
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
