import Image from 'next/image';
import Link from 'next/link';
import type { AppLocale } from '@/locales';
import { SITE_CONTACT } from './site-config';
import { FloatingSiteActions } from './floating-actions';

type SiteFooterProps = {
  locale: AppLocale;
  portalUrl: string;
};

export function SiteFooter({ locale, portalUrl }: SiteFooterProps) {
  const prefix = `/${locale}`;
  const year = new Date().getFullYear();

  return (
    <>
      <footer className="relative overflow-hidden bg-[#020E28] text-slate-200">
        <Image
          src="/site/footer-bg.webp"
          alt=""
          fill
          sizes="100vw"
          className="object-cover opacity-15"
        />
        <div className="relative mx-auto max-w-[1280px] px-5 pb-8 pt-16 sm:px-6 lg:pt-20">
          <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
            {/* Brand column */}
            <div className="space-y-4">
              <Link href={prefix} className="inline-block">
                <Image
                  src="/brand/logo-clox-light.webp"
                  alt="CLOX"
                  width={150}
                  height={43}
                  className="h-10 w-auto"
                />
              </Link>
              <p className="font-body text-sm leading-relaxed text-slate-300">
                Australia&apos;s digital full-load freight marketplace connecting corporate
                senders directly with vetted heavy-vehicle operators and modern fleet
                management tools.
              </p>
              <div className="flex items-center gap-3 pt-1">
                <a
                  href={SITE_CONTACT.socials.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="CLOX on LinkedIn"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/5 text-slate-200 transition hover:border-[#FD5523] hover:bg-[#FD5523] hover:text-white"
                >
                  <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
                  </svg>
                </a>
                <a
                  href={SITE_CONTACT.socials.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="CLOX on Instagram"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/5 text-slate-200 transition hover:border-[#FD5523] hover:bg-[#FD5523] hover:text-white"
                >
                  <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M7.8 2h8.4C19.4 2 22 4.6 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8C4.6 22 2 19.4 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2m-.2 2A3.6 3.6 0 0 0 4 7.6v8.8C4 18.39 5.61 20 7.6 20h8.8a3.6 3.6 0 0 0 3.6-3.6V7.6C20 5.61 18.39 4 16.4 4H7.6m9.65 1.5a1.25 1.25 0 0 1 1.25 1.25A1.25 1.25 0 0 1 17.25 8 1.25 1.25 0 0 1 16 6.75a1.25 1.25 0 0 1 1.25-1.25M12 7a5 5 0 0 1 5 5 5 5 0 0 1-5 5 5 5 0 0 1-5-5 5 5 0 0 1 5-5m0 2a3 3 0 0 0-3 3 3 3 0 0 0 3 3 3 3 0 0 0 3-3 3 3 0 0 0-3-3z" />
                  </svg>
                </a>
                <a
                  href={SITE_CONTACT.socials.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="CLOX on Facebook"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/5 text-slate-200 transition hover:border-[#FD5523] hover:bg-[#FD5523] hover:text-white"
                >
                  <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5z" />
                  </svg>
                </a>
              </div>
            </div>

            {/* Services */}
            <div>
              <h3 className="font-display text-sm font-bold uppercase tracking-wider text-white">
                Services
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-slate-300">
                <li>
                  <Link href={`${prefix}/marketplace`} className="transition hover:text-[#FD5523]">
                    Freight Marketplace
                  </Link>
                </li>
                <li>
                  <Link href={`${prefix}/fleet-management`} className="transition hover:text-[#FD5523]">
                    Fleet Management
                  </Link>
                </li>
                <li>
                  <Link href={`${prefix}/how-it-works`} className="transition hover:text-[#FD5523]">
                    How CLOX Works
                  </Link>
                </li>
                <li>
                  <Link href={`${prefix}/fair-pricing`} className="transition hover:text-[#FD5523]">
                    Fair Pricing &amp; Transparency
                  </Link>
                </li>
                <li>
                  <a
                    href={portalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="transition hover:text-[#FD5523]"
                  >
                    Operations Portal Login
                  </a>
                </li>
              </ul>
            </div>

            {/* Company & Partners */}
            <div>
              <h3 className="font-display text-sm font-bold uppercase tracking-wider text-white">
                Company
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-slate-300">
                <li>
                  <Link href={`${prefix}/about`} className="transition hover:text-[#FD5523]">
                    About Us
                  </Link>
                </li>
                <li>
                  <Link href={`${prefix}/faq`} className="transition hover:text-[#FD5523]">
                    Frequently Asked Questions
                  </Link>
                </li>
                <li>
                  <Link href={`${prefix}/contact`} className="transition hover:text-[#FD5523]">
                    Contact &amp; Enquiries
                  </Link>
                </li>
                <li>
                  <Link href={`${prefix}/registry`} className="transition hover:text-[#FD5523]">
                    Early Access Registry
                  </Link>
                </li>
                <li>
                  <Link href={`${prefix}/partner/eoi`} className="transition hover:text-[#FD5523]">
                    Partner EOI
                  </Link>
                </li>
                <li>
                  <Link href={`${prefix}/investors`} className="transition hover:text-[#FD5523]">
                    Investors
                  </Link>
                </li>
              </ul>
            </div>

            {/* Contact */}
            <div>
              <h3 className="font-display text-sm font-bold uppercase tracking-wider text-white">
                Get in Touch
              </h3>
              <ul className="mt-4 space-y-3 text-sm text-slate-300">
                <li>
                  <a href={SITE_CONTACT.phoneHref} className="font-semibold text-white transition hover:text-[#FD5523]">
                    {SITE_CONTACT.phoneDisplay}
                  </a>
                </li>
                <li>
                  <a href={SITE_CONTACT.emailHref} className="transition hover:text-[#FD5523]">
                    {SITE_CONTACT.email}
                  </a>
                </li>
                <li className="text-slate-400">{SITE_CONTACT.location}</li>
                <li className="text-xs text-slate-400">{SITE_CONTACT.hours}</li>
              </ul>
            </div>
          </div>

          <div className="mt-12 rounded-t-3xl bg-[#FD5523] px-6 py-5 text-white shadow-lg sm:px-8">
            <div className="flex flex-col items-center justify-between gap-3 text-center text-xs sm:flex-row sm:text-left">
              <p className="font-medium text-white/95">
                © {year} {SITE_CONTACT.legalEntity} trading as {SITE_CONTACT.tradingName} (ABN{' '}
                {SITE_CONTACT.abn}). All rights reserved.
              </p>
              <div className="flex items-center gap-5 font-semibold">
                <Link href={`${prefix}/privacy`} className="text-white/95 underline-offset-4 hover:underline">
                  Privacy Policy
                </Link>
                <Link href={`${prefix}/terms`} className="text-white/95 underline-offset-4 hover:underline">
                  Terms &amp; Conditions
                </Link>
              </div>
            </div>
          </div>
          {/* Bottom clearance so fixed Call Us / Ask CLOX pills never overlap copyright links */}
          <div className="h-14" aria-hidden="true" />
        </div>
      </footer>

      <FloatingSiteActions />
    </>
  );
}
