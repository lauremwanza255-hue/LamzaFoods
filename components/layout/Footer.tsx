import Link from 'next/link';
import { Clock, Facebook, Instagram, Linkedin, Mail, MapPin, Phone } from 'lucide-react';
import { footerColumns, site } from '@/data/site';
import { showClaim } from '@/lib/config';
import { BrandLogo } from './BrandLogo';

const socialIcons = { Facebook, Instagram, LinkedIn: Linkedin } as const;

/** Social icons only for accounts that exist (a URL is set in data/site.ts). */
function SocialLinks() {
  const live = site.social.filter((s) => s.url);
  if (!live.length) return null;
  return (
    <ul className="mt-4 flex gap-3" aria-label="Social media">
      {live.map((s) => {
        const I = socialIcons[s.name as keyof typeof socialIcons];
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
