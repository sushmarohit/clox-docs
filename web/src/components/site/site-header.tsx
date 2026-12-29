'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import type { AppLocale } from '@/locales';
import { LanguageSwitcher } from '@/components/language-switcher';
import { SITE_CONTACT } from './site-config';

type SiteHeaderProps = {
  locale: AppLocale;
  portalUrl: string;
};

export function SiteHeader({ locale, portalUrl }: SiteHeaderProps) {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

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
    { label: 'Home', href: prefix, active: isActive('') },
    { label: 'About', href: `${prefix}/about`, active: isActive('/about') },
    {
      label: 'Services',
      href: `${prefix}/marketplace`,
      active: isActive('/marketplace') || isActive('/fleet-management') || isActive('/how-it-works'),
      children: [
        { label: 'Marketplace', href: `${prefix}/marketplace`, desc: 'Post loads & compare carrier bids' },
        { label: 'Fleet Management', href: `${prefix}/fleet-management`, desc: 'Vehicles, drivers & analytics' },
        { label: 'How It Works', href: `${prefix}/how-it-works`, desc: '4-step digital shipping journey' },
      ],
    },
    { label: 'FAQ', href: `${prefix}/faq`, active: isActive('/faq') },
    { label: 'Contact', href: `${prefix}/contact`, active: isActive('/contact') },
  ];

  return (
    <header className="sticky top-0 z-50 w-full border-b border-white/10 bg-[#020E28]/95 text-white backdrop-blur-md">
      {/* Top utility bar */}
      <div className="hidden border-b border-white/10 bg-[#01091B] text-xs text-slate-300 lg:block">
        <div className="mx-auto flex max-w-[1280px] items-center justify-between px-6 py-2">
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
          <div className="flex items-center gap-4">
            <Link
              href={`${prefix}/registry`}
              className="text-slate-300 transition hover:text-white"
            >
              Early Access Registry
            </Link>
            <span className="text-white/20">|</span>
            <LanguageSwitcher />
          </div>
        </div>
      </div>

      {/* Main navbar */}
      <div className="mx-auto flex max-w-[1280px] items-center justify-between gap-4 px-5 py-3.5 sm:px-6">
        <Link href={prefix} className="flex shrink-0 items-center" aria-label="CLOX Home">
          <Image
            src="/brand/logo-clox-light.webp"
            alt="CLOX"
            width={150}
            height={43}
            priority
            className="h-9 w-auto sm:h-10"
          />
        </Link>

        {/* Desktop nav */}
        <nav aria-label="Primary navigation" className="hidden items-center gap-1 lg:flex">
          {navLinks.map((item) =>
            item.children ? (
              <div key={item.label} ref={dropdownRef} className="relative">
                <button
                  type="button"
                  onClick={() => setServicesOpen((v) => !v)}
                  aria-expanded={servicesOpen}
                  aria-haspopup="menu"
                  className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 font-body text-sm font-medium transition ${
                    item.active ? 'text-[#FD5523]' : 'text-slate-200 hover:text-white'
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
                  <div className="absolute left-0 top-full w-64 pt-2">
                    <div className="rounded-xl border border-white/10 bg-[#071738] p-2 shadow-2xl">
                      {item.children.map((sub) => (
                        <Link
                          key={sub.href}
                          href={sub.href}
                          onClick={() => setServicesOpen(false)}
                          className="block rounded-lg px-3.5 py-2.5 transition hover:bg-white/10"
                        >
                          <div className="text-sm font-semibold text-white">{sub.label}</div>
                          <div className="text-xs text-slate-400">{sub.desc}</div>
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
                className={`rounded-lg px-3.5 py-2 font-body text-sm font-medium transition ${
                  item.active ? 'text-[#FD5523]' : 'text-slate-200 hover:text-white'
                }`}
              >
                {item.label}
              </Link>
            ),
          )}
        </nav>

        {/* Desktop CTAs */}
        <div className="hidden items-center gap-3 lg:flex">
          <a
            href={portalUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-lg border border-white/20 px-4 py-2 text-sm font-semibold text-white transition hover:border-white/50 hover:bg-white/10"
          >
            Portal Login
          </a>
          <Link
            href={`${prefix}/contact#enquiry-form`}
            className="inline-flex items-center gap-2 rounded-lg bg-[#FD5523] px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-[#FD5523]/25 transition hover:bg-[#e24717]"
          >
            <span>Book a Load</span>
            <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
              <path d="M5 12h14M13 5l7 7-7 7" />
            </svg>
          </Link>
        </div>

        {/* Mobile menu toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((v) => !v)}
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={mobileOpen}
          className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/15 text-white lg:hidden"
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

      {/* Mobile drawer */}
      {mobileOpen ? (
        <div className="border-t border-white/10 bg-[#020E28] px-5 pb-6 pt-4 lg:hidden">
          <nav className="flex flex-col gap-1" aria-label="Mobile navigation">
            <Link
              href={prefix}
              onClick={() => setMobileOpen(false)}
              className="rounded-lg px-3 py-2.5 text-base font-medium text-white hover:bg-white/10"
            >
              Home
            </Link>
            <Link
              href={`${prefix}/about`}
              onClick={() => setMobileOpen(false)}
              className="rounded-lg px-3 py-2.5 text-base font-medium text-white hover:bg-white/10"
            >
              About Us
            </Link>
            <Link
              href={`${prefix}/marketplace`}
              onClick={() => setMobileOpen(false)}
              className="rounded-lg px-3 py-2.5 text-base font-medium text-white hover:bg-white/10"
            >
              Marketplace
            </Link>
            <Link
              href={`${prefix}/fleet-management`}
              onClick={() => setMobileOpen(false)}
              className="rounded-lg px-3 py-2.5 text-base font-medium text-white hover:bg-white/10"
            >
              Fleet Management
            </Link>
            <Link
              href={`${prefix}/how-it-works`}
              onClick={() => setMobileOpen(false)}
              className="rounded-lg px-3 py-2.5 text-base font-medium text-white hover:bg-white/10"
            >
              How It Works
            </Link>
            <Link
              href={`${prefix}/faq`}
              onClick={() => setMobileOpen(false)}
              className="rounded-lg px-3 py-2.5 text-base font-medium text-white hover:bg-white/10"
            >
              FAQ
            </Link>
            <Link
              href={`${prefix}/contact`}
              onClick={() => setMobileOpen(false)}
              className="rounded-lg px-3 py-2.5 text-base font-medium text-white hover:bg-white/10"
            >
              Contact
            </Link>
          </nav>

          <div className="mt-4 flex flex-col gap-2.5 border-t border-white/10 pt-4">
            <Link
              href={`${prefix}/contact#enquiry-form`}
              onClick={() => setMobileOpen(false)}
              className="w-full rounded-lg bg-[#FD5523] px-4 py-3 text-center text-sm font-semibold text-white"
            >
              Book a Load
            </Link>
            <a
              href={portalUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full rounded-lg border border-white/20 px-4 py-2.5 text-center text-sm font-semibold text-white"
            >
              Portal Login
            </a>
            <div className="flex items-center justify-between pt-2 text-xs text-slate-300">
              <a href={SITE_CONTACT.phoneHref} className="font-medium text-white">
                {SITE_CONTACT.phoneDisplay}
              </a>
              <LanguageSwitcher />
            </div>
          </div>
        </div>
      ) : null}
    </header>
  );
}
