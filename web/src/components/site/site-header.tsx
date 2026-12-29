'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import type { AppLocale } from '@/locales';
import { LanguageSwitcher } from '@/components/language-switcher';
import { getSiteCopy } from './copy';
import { SITE_CONTACT } from './site-config';

type SiteHeaderProps = {
  locale: AppLocale;
  portalUrl: string;
};

export function SiteHeader({ locale, portalUrl }: SiteHeaderProps) {
  const pathname = usePathname();
  const t = getSiteCopy(locale).nav;
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    function handleOutside(e: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setServicesOpen(false);
      }
    }
    function handleEsc(e: KeyboardEvent) {
      if (e.key === 'Escape') {
        setServicesOpen(false);
        setMobileOpen(false);
      }
    }
    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('keydown', handleEsc);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('keydown', handleEsc);
    };
  }, []);

  const prefix = `/${locale}`;
  const isActive = (path: string) => {
    const target = path === '' ? prefix : `${prefix}${path}`;
    return pathname === target || (path !== '' && pathname?.startsWith(`${target}/`));
  };

  const navLinks = [
    { label: t.home, href: prefix, active: isActive('') },
    { label: t.about, href: `${prefix}/about`, active: isActive('/about') },
    {
      label: t.services,
      href: `${prefix}/marketplace`,
      active: isActive('/marketplace') || isActive('/fleet-management') || isActive('/how-it-works'),
      children: [
        { label: t.marketplace, href: `${prefix}/marketplace`, desc: t.marketplaceDesc },
        {
          label: t.fleetManagement,
          href: `${prefix}/fleet-management`,
          desc: t.fleetManagementDesc,
        },
        { label: t.howItWorks, href: `${prefix}/how-it-works`, desc: t.howItWorksDesc },
      ],
    },
    { label: t.faq, href: `${prefix}/faq`, active: isActive('/faq') },
    { label: t.contact, href: `${prefix}/contact`, active: isActive('/contact') },
  ];

  return (
    <header className="sticky top-0 z-50 w-full bg-[#020E28]">
      {/* Top utility bar */}
      <div
        className={`hidden border-b border-white/10 bg-[#01091B] text-xs text-slate-300 transition-all lg:block ${
          scrolled ? 'max-h-0 overflow-hidden border-b-0 py-0 opacity-0' : 'py-2 opacity-100'
        }`}
      >
        <div className="mx-auto flex max-w-[1280px] items-center justify-between px-6">
          <div className="flex items-center gap-6">
            <a
              href={SITE_CONTACT.phoneHref}
              className="inline-flex items-center gap-2 font-medium text-slate-200 transition hover:text-[#FD5523]"
            >
              <svg className="h-3.5 w-3.5 text-[#FD5523]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
              </svg>
              <span>{SITE_CONTACT.phoneDisplay}</span>
            </a>
            <a
              href={SITE_CONTACT.emailHref}
              className="inline-flex items-center gap-2 text-slate-300 transition hover:text-[#FD5523]"
            >
              <svg className="h-3.5 w-3.5 text-[#FD5523]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <rect width="20" height="16" x="2" y="4" rx="2" />
                <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
              </svg>
              <span>{SITE_CONTACT.email}</span>
            </a>
            <span className="text-slate-400">{SITE_CONTACT.location}</span>
          </div>
          <div className="text-slate-400">{SITE_CONTACT.hours}</div>
        </div>
      </div>

      {/* Floating pill navbar container matching reference design */}
      <div className="mx-auto max-w-[1280px] px-4 py-3 sm:px-6">
        <div
          className={`flex items-center justify-between gap-3 rounded-full bg-white px-5 py-2.5 text-[#020E28] shadow-xl shadow-black/20 transition-all sm:px-7 ${
            scrolled ? 'ring-1 ring-slate-200/80' : ''
          }`}
        >
          <Link href={prefix} className="flex shrink-0 items-center" aria-label="CLOX Home">
            <Image
              src="/brand/logo-clox.webp"
              alt="CLOX"
              width={140}
              height={40}
              priority
              className="h-8 w-auto sm:h-9"
            />
          </Link>

          {/* Desktop nav */}
          <nav aria-label="Primary navigation" className="hidden items-center gap-0.5 lg:flex">
            {navLinks.map((item) =>
              item.children ? (
                <div key={item.label} ref={dropdownRef} className="relative">
                  <button
                    type="button"
                    onClick={() => setServicesOpen((v) => !v)}
                    aria-expanded={servicesOpen}
                    aria-haspopup="menu"
                    className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 font-body text-sm font-semibold transition ${
                      item.active
                        ? 'text-[#FD5523]'
                        : 'text-[#020E28] hover:bg-slate-100 hover:text-[#FD5523]'
                    }`}
                  >
                    {item.label}
                    <svg
                      className={`h-3.5 w-3.5 transition-transform ${servicesOpen ? 'rotate-180' : ''}`}
                      viewBox="0 0 20 20"
                      fill="currentColor"
                    >
                      <path
                        fillRule="evenodd"
                        d="M5.23 7.21a.75.75 0 0 1 1.06.02L10 11.168l3.71-3.938a.75.75 0 1 1 1.08 1.04l-4.25 4.5a.75.75 0 0 1-1.08 0l-4.25-4.5a.75.75 0 0 1 .02-1.06Z"
                        clipRule="evenodd"
                      />
                    </svg>
                  </button>
                  {servicesOpen ? (
                    <div className="absolute left-0 top-full w-64 pt-3">
                      <div className="rounded-2xl border border-slate-200 bg-white p-2 shadow-2xl">
                        {item.children.map((sub) => (
                          <Link
                            key={sub.href}
                            href={sub.href}
                            onClick={() => setServicesOpen(false)}
                            className="block rounded-xl px-3.5 py-2.5 transition hover:bg-slate-100"
                          >
                            <div className="text-sm font-bold text-[#020E28]">{sub.label}</div>
                            <div className="text-xs text-slate-500">{sub.desc}</div>
                          </Link>
                        ))}
                      </div>
                    </div>
                  ) : null}
                </div>
              ) : (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`rounded-full px-3.5 py-2 font-body text-sm font-semibold transition ${
                    item.active
                      ? 'text-[#FD5523]'
                      : 'text-[#020E28] hover:bg-slate-100 hover:text-[#FD5523]'
                  }`}
                >
                  {item.label}
                </Link>
              ),
            )}
          </nav>

          {/* Desktop CTAs + always-visible LanguageSwitcher */}
          <div className="hidden items-center gap-2 lg:flex">
            <LanguageSwitcher className="text-[#020E28]" />
            <a
              href={portalUrl}
              className="rounded-full border border-slate-300 px-4 py-2 text-sm font-semibold text-[#020E28] transition hover:border-[#020E28] hover:bg-slate-50"
            >
              {t.portalLogin}
            </a>
            <Link
              href={`${prefix}/contact#enquiry-form`}
              className="inline-flex items-center gap-2 rounded-full bg-[#FD5523] px-5 py-2.5 text-sm font-semibold text-white shadow-md shadow-[#FD5523]/30 transition hover:bg-[#e24717]"
            >
              <span>{t.bookALoad}</span>
              <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                <path d="M7 17 17 7M7 7h10v10" />
              </svg>
            </Link>
          </div>

          {/* Mobile language + menu toggle */}
          <div className="flex items-center gap-1.5 lg:hidden">
            <LanguageSwitcher className="text-[#020E28]" />
            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 text-[#020E28]"
            >
              {mobileOpen ? (
                <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M18 6 6 18M6 6l12 12" />
                </svg>
              ) : (
                <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile drawer */}
      {mobileOpen ? (
        <div className="border-t border-white/10 bg-[#020E28] px-5 pb-6 pt-4 text-white lg:hidden">
          <nav className="flex flex-col gap-1" aria-label="Mobile navigation">
            <Link
              href={prefix}
              onClick={() => setMobileOpen(false)}
              className="rounded-lg px-3 py-2.5 text-base font-medium text-white hover:bg-white/10"
            >
              {t.home}
            </Link>
            <Link
              href={`${prefix}/about`}
              onClick={() => setMobileOpen(false)}
              className="rounded-lg px-3 py-2.5 text-base font-medium text-white hover:bg-white/10"
            >
              {t.aboutUs}
            </Link>
            <Link
              href={`${prefix}/marketplace`}
              onClick={() => setMobileOpen(false)}
              className="rounded-lg px-3 py-2.5 text-base font-medium text-white hover:bg-white/10"
            >
              {t.marketplace}
            </Link>
            <Link
              href={`${prefix}/fleet-management`}
              onClick={() => setMobileOpen(false)}
              className="rounded-lg px-3 py-2.5 text-base font-medium text-white hover:bg-white/10"
            >
              {t.fleetManagement}
            </Link>
            <Link
              href={`${prefix}/how-it-works`}
              onClick={() => setMobileOpen(false)}
              className="rounded-lg px-3 py-2.5 text-base font-medium text-white hover:bg-white/10"
            >
              {t.howItWorks}
            </Link>
            <Link
              href={`${prefix}/faq`}
              onClick={() => setMobileOpen(false)}
              className="rounded-lg px-3 py-2.5 text-base font-medium text-white hover:bg-white/10"
            >
              {t.faq}
            </Link>
            <Link
              href={`${prefix}/contact`}
              onClick={() => setMobileOpen(false)}
              className="rounded-lg px-3 py-2.5 text-base font-medium text-white hover:bg-white/10"
            >
              {t.contact}
            </Link>
          </nav>

          <div className="mt-4 flex flex-col gap-2.5 border-t border-white/10 pt-4">
            <Link
              href={`${prefix}/contact#enquiry-form`}
              onClick={() => setMobileOpen(false)}
              className="w-full rounded-full bg-[#FD5523] px-4 py-3 text-center text-sm font-semibold text-white"
            >
              {t.bookALoad}
            </Link>
            <a
              href={portalUrl}
              className="w-full rounded-full border border-white/25 px-4 py-2.5 text-center text-sm font-semibold text-white"
            >
              {t.portalLogin}
            </a>
            <div className="flex items-center justify-between pt-2 text-xs text-slate-300">
              <a href={SITE_CONTACT.phoneHref} className="font-medium text-white">
                {SITE_CONTACT.phoneDisplay}
              </a>
              <span className="text-slate-400">{SITE_CONTACT.email}</span>
            </div>
          </div>
        </div>
      ) : null}
    </header>
  );
}
