import type { ReactNode } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import type { AppLocale } from '@/locales';
import { getSiteCopy } from './copy';
import { getPortalLoginUrl } from './site-config';
import { SiteHeader } from './site-header';
import { SiteFooter } from './site-footer';

type SiteShellProps = {
  locale: AppLocale;
  children: ReactNode;
};

export function SiteShell({ locale, children }: SiteShellProps) {
  const portalUrl = getPortalLoginUrl();
  return (
    <div className="flex min-h-screen flex-col bg-white font-body text-[#2C3E50]">
      <SiteHeader locale={locale} portalUrl={portalUrl} />
      <main className="flex-1">{children}</main>
      <SiteFooter locale={locale} portalUrl={portalUrl} />
    </div>
  );
}

type PageHeroProps = {
  eyebrow: string;
  title: string;
  subtitle: string;
  imageSrc: string;
  locale: AppLocale;
  breadcrumb: string;
  ctaLabel?: string;
  ctaHref?: string;
};

export function PageHero({
  eyebrow,
  title,
  subtitle,
  imageSrc,
  locale,
  breadcrumb,
  ctaLabel,
  ctaHref,
}: PageHeroProps) {
  return (
    <section className="relative overflow-hidden bg-[#020E28] py-20 text-white lg:py-28">
      <Image
        src={imageSrc}
        alt=""
        fill
        priority
        sizes="100vw"
        className="object-cover opacity-30"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-[#020E28]/95 via-[#020E28]/80 to-[#020E28]/55" />
      <div className="relative mx-auto max-w-[1280px] px-5 sm:px-6">
        <nav aria-label="Breadcrumb" className="mb-4 flex items-center gap-2 text-xs font-medium text-slate-300">
          <Link href={`/${locale}`} className="transition hover:text-[#FD5523]">
            {getSiteCopy(locale).nav.home}
          </Link>
          <span>/</span>
          <span className="text-[#FD5523]">{breadcrumb}</span>
        </nav>
        <p className="font-display text-xs font-bold uppercase tracking-[0.2em] text-[#FD5523]">
          {eyebrow}
        </p>
        <h1 className="mt-3 max-w-3xl font-display text-3xl font-extrabold uppercase tracking-tight text-white sm:text-5xl">
          {title}
        </h1>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-200 sm:text-lg">
          {subtitle}
        </p>
        {ctaLabel && ctaHref ? (
          <div className="mt-8">
            <Link
              href={ctaHref}
              className="inline-flex items-center gap-2 rounded-lg bg-[#FD5523] px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-[#FD5523]/25 transition hover:bg-[#e24717]"
            >
              <span>{ctaLabel}</span>
              <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                <path d="M5 12h14M13 5l7 7-7 7" />
              </svg>
            </Link>
          </div>
        ) : null}
      </div>
    </section>
  );
}
