'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import type { AppLocale } from '@/locales';
import { getSiteCopy } from './copy';
import { SITE_CONTACT, VEHICLE_CLASSES } from './site-config';
import { ContactEnquiryForm } from './contact-form';
import { RevealOnScroll } from './reveal-on-scroll';

type LandingPageProps = {
  locale: AppLocale;
  portalUrl: string;
};

export function LandingPage({ locale, portalUrl }: LandingPageProps) {
  const prefix = `/${locale}`;
  const site = getSiteCopy(locale);
  const L = site.landing;

  const [slideIdx, setSlideIdx] = useState(0);
  const [industryIdx, setIndustryIdx] = useState(0);
  const [selectedVehicle, setSelectedVehicle] = useState(VEHICLE_CLASSES[0]);
  const [opsTab, setOpsTab] = useState<'shippers' | 'carriers'>('shippers');
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setSlideIdx((prev) => (prev + 1) % L.heroSlides.length);
    }, 6500);
    return () => clearInterval(timer);
  }, [L.heroSlides.length]);

  const currentSlide = L.heroSlides[slideIdx];
  const visibleIndustries = [
    L.industries[industryIdx % L.industries.length],
    L.industries[(industryIdx + 1) % L.industries.length],
    L.industries[(industryIdx + 2) % L.industries.length],
  ];

  return (
    <>
      {/* 1. FULL-BLEED HERO CAROUSEL WITH STEPPED CORNER CONTROL */}
      <section
        id="home"
        className="relative min-h-[620px] overflow-hidden bg-[#020E28] text-white lg:min-h-[720px]"
      >
        {L.heroSlides.map((slide, idx) => (
          <div
            key={slide.image}
            className={`absolute inset-0 transition-opacity duration-700 ${
              idx === slideIdx ? 'opacity-100' : 'pointer-events-none opacity-0'
            }`}
          >
            <Image
              src={slide.image}
              alt=""
              fill
              priority={idx === 0}
              sizes="100vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#020E28]/95 via-[#020E28]/78 to-[#020E28]/45" />
          </div>
        ))}

        {/* Giant ghost watermark */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 select-none overflow-hidden text-center font-display text-[20vw] font-extrabold uppercase leading-none tracking-tighter text-white/[0.045]"
        >
          LOGISTICS
        </div>

        <div className="relative mx-auto flex min-h-[620px] max-w-[1280px] flex-col justify-center px-5 pb-24 pt-16 sm:px-6 lg:min-h-[720px] lg:pb-28">
          <div key={`${locale}-${slideIdx}`} className="max-w-3xl animate-hero-fade-up">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#FD5523]/40 bg-[#FD5523]/15 px-3.5 py-1 font-display text-xs font-bold uppercase tracking-widest text-[#FD5523]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#FD5523]" />
              {currentSlide.eyebrow}
            </span>
            <h1 className="mt-5 font-display text-3xl font-extrabold uppercase leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-6xl">
              {currentSlide.title}
            </h1>
            <p className="mt-5 max-w-2xl font-body text-base leading-relaxed text-slate-200 sm:text-lg">
              {currentSlide.subtitle}
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-full bg-[#FD5523] px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-[#FD5523]/30 transition hover:-translate-y-0.5 hover:bg-[#e24717]"
              >
                <span>{L.heroPrimaryCta}</span>
                <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                  <path d="M5 12h14M13 5l7 7-7 7" />
                </svg>
              </a>
              <a
                href={portalUrl}
                className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-7 py-3.5 text-sm font-semibold text-white backdrop-blur-sm transition hover:bg-white/20"
              >
                <span>{L.heroPortalCta}</span>
              </a>
            </div>
          </div>

          <div className="mt-10 flex items-center gap-3">
            {L.heroSlides.map((s, idx) => (
              <button
                key={s.image}
                type="button"
                aria-label={`Show slide ${idx + 1}`}
                onClick={() => setSlideIdx(idx)}
                className={`h-2 rounded-full transition-all ${
                  idx === slideIdx ? 'w-10 bg-[#FD5523]' : 'w-2.5 bg-white/35 hover:bg-white/60'
                }`}
              />
            ))}
          </div>
        </div>

        {/* Bottom-right stepped orange/white corner control block */}
        <div className="absolute bottom-0 right-0 z-10 flex items-stretch overflow-hidden rounded-tl-3xl shadow-2xl">
          <div className="flex items-center gap-2 bg-white px-4 py-3.5 text-[#020E28] sm:px-5">
            <button
              type="button"
              aria-label="Previous slide"
              onClick={() =>
                setSlideIdx((prev) => (prev - 1 + L.heroSlides.length) % L.heroSlides.length)
              }
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-slate-300 text-[#020E28] transition hover:border-[#FD5523] hover:bg-[#FD5523] hover:text-white"
            >
              <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                <path d="M19 12H5M11 19l-7-7 7-7" />
              </svg>
            </button>
            <span className="min-w-[44px] text-center font-display text-xs font-extrabold text-slate-500">
              0{slideIdx + 1} / 0{L.heroSlides.length}
            </span>
            <button
              type="button"
              aria-label="Next slide"
              onClick={() => setSlideIdx((prev) => (prev + 1) % L.heroSlides.length)}
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-slate-300 text-[#020E28] transition hover:border-[#FD5523] hover:bg-[#FD5523] hover:text-white"
            >
              <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                <path d="M5 12h14M13 5l7 7-7 7" />
              </svg>
            </button>
          </div>
          <a
            href="#contact"
            className="hidden items-center gap-2 bg-[#FD5523] px-6 py-3.5 font-display text-sm font-bold text-white transition hover:bg-[#e24717] sm:inline-flex"
          >
            <span>{site.nav.bookALoad}</span>
            <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
              <path d="M7 17 17 7M7 7h10v10" />
            </svg>
          </a>
        </div>
      </section>

      {/* ANIMATED MARQUEE TICKER BANNER */}
      <div
        aria-hidden="true"
        className="overflow-hidden border-y border-white/10 bg-[#020E28] py-4 text-white"
      >
        <div className="clox-marquee-track flex items-center gap-10">
          {[...L.marquee, ...L.marquee].map((item, idx) => (
            <div key={`${item.text}-${idx}`} className="flex shrink-0 items-center gap-10">
              <span
                className={`font-display text-lg font-extrabold uppercase tracking-wider sm:text-2xl ${
                  item.outline
                    ? 'text-transparent [-webkit-text-stroke:1px_rgba(255,255,255,0.55)]'
                    : 'text-white'
                }`}
              >
                {item.text}
              </span>
              <span className="h-2.5 w-2.5 rotate-45 bg-[#FD5523]" />
            </div>
          ))}
        </div>
      </div>

      {/* 2. ABOUT OVERVIEW */}
      <section id="about" className="relative overflow-hidden bg-white py-16 lg:py-24">
        <Image
          src="/site/container-accent.webp"
          alt=""
          width={140}
          height={137}
          className="pointer-events-none absolute -left-6 top-8 hidden animate-about-float opacity-85 lg:block"
        />
        <RevealOnScroll className="mx-auto grid max-w-[1280px] items-center gap-12 px-5 sm:px-6 lg:grid-cols-2">
          <div className="relative pb-10 pr-6 sm:pb-12 sm:pr-12">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-3xl shadow-xl">
              <Image
                src="/site/about-freight-1.webp"
                alt={L.aboutTitle}
                fill
                sizes="(max-width: 1024px) 100vw, 46vw"
                className="object-cover"
              />
            </div>
            <div className="absolute bottom-0 right-0 h-40 w-40 overflow-hidden rounded-full border-8 border-white shadow-2xl sm:h-52 sm:w-52">
              <Image
                src="/site/about-freight-2.webp"
                alt="CLOX fleet"
                fill
                sizes="208px"
                className="object-cover"
              />
            </div>
          </div>

          <div>
            <p className="font-display text-xs font-bold uppercase tracking-[0.2em] text-[#FD5523]">
              {L.aboutEyebrow}
            </p>
            <h2 className="mt-2 font-display text-3xl font-extrabold text-[#020E28] sm:text-4xl">
              {L.aboutTitle}
            </h2>
            <p className="mt-4 leading-relaxed text-slate-600">{L.aboutBody}</p>

            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl border border-slate-200 bg-[#F8FAFC] p-5">
                <h3 className="font-display text-base font-bold text-[#020E28]">
                  {L.visionTitle}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{L.visionBody}</p>
              </div>
              <div className="rounded-2xl border border-slate-200 bg-[#F8FAFC] p-5">
                <h3 className="font-display text-base font-bold text-[#020E28]">
                  {L.missionTitle}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{L.missionBody}</p>
              </div>
            </div>

            <div className="mt-7 flex flex-wrap gap-4">
              <Link
                href={`${prefix}/about`}
                className="inline-flex items-center gap-2 rounded-full bg-[#020E28] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#133A6B]"
              >
                <span>{L.readMoreAbout}</span>
                <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                  <path d="M5 12h14M13 5l7 7-7 7" />
                </svg>
              </Link>
              <Link
                href={`${prefix}/how-it-works`}
                className="inline-flex items-center gap-2 rounded-full border border-slate-300 px-6 py-3 text-sm font-semibold text-[#020E28] transition hover:border-[#FD5523] hover:text-[#FD5523]"
              >
                <span>{L.howCloxWorks}</span>
              </Link>
            </div>
          </div>
        </RevealOnScroll>
      </section>

      {/* 3. WHAT WE OFFER */}
      <section id="what-we-offer" className="bg-[#ECF0F1]/70 py-16 lg:py-24">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-6">
          <div className="mx-auto max-w-2xl text-center">
            <p className="font-display text-xs font-bold uppercase tracking-[0.2em] text-[#FD5523]">
              {L.offerEyebrow}
            </p>
            <h2 className="mt-2 font-display text-3xl font-extrabold text-[#020E28] sm:text-4xl">
              {L.offerTitle}
            </h2>
            <p className="mt-3 text-slate-600">{L.offerSubtitle}</p>
          </div>

          <div className="mt-12 grid gap-8 lg:grid-cols-2">
            <div className="flex flex-col justify-between rounded-3xl border border-slate-200 bg-white p-8 shadow-sm transition hover:shadow-xl">
              <div>
                <span className="inline-flex rounded-full bg-[#FD5523]/10 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#FD5523]">
                  {L.offerMarketplaceBadge}
                </span>
                <h3 className="mt-4 font-display text-2xl font-extrabold text-[#020E28]">
                  {L.offerMarketplaceTitle}
                </h3>
                <p className="mt-3 leading-relaxed text-slate-600">{L.offerMarketplaceBody}</p>
                <ul className="mt-5 space-y-2.5 text-sm text-slate-700">
                  {L.offerMarketplaceBullets.map((b) => (
                    <li key={b} className="flex items-center gap-2.5">
                      <span className="h-2 w-2 shrink-0 rounded-full bg-[#FD5523]" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="mt-7">
                <Link
                  href={`${prefix}/marketplace`}
                  className="inline-flex items-center gap-2 font-semibold text-[#FD5523] transition hover:gap-3"
                >
                  <span>{L.offerMarketplaceCta}</span>
                  <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                    <path d="M5 12h14M13 5l7 7-7 7" />
                  </svg>
                </Link>
              </div>
            </div>

            <div className="flex flex-col justify-between rounded-3xl border border-slate-200 bg-[#020E28] p-8 text-white shadow-sm transition hover:shadow-xl">
              <div>
                <span className="inline-flex rounded-full bg-[#FD5523]/20 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#FD5523]">
                  {L.offerFleetBadge}
                </span>
                <h3 className="mt-4 font-display text-2xl font-extrabold text-white">
                  {L.offerFleetTitle}
                </h3>
                <p className="mt-3 leading-relaxed text-slate-300">{L.offerFleetBody}</p>
                <ul className="mt-5 space-y-2.5 text-sm text-slate-200">
                  {L.offerFleetBullets.map((b) => (
                    <li key={b} className="flex items-center gap-2.5">
                      <span className="h-2 w-2 shrink-0 rounded-full bg-[#FD5523]" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="mt-7">
                <Link
                  href={`${prefix}/fleet-management`}
                  className="inline-flex items-center gap-2 font-semibold text-[#FD5523] transition hover:gap-3"
                >
                  <span>{L.offerFleetCta}</span>
                  <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                    <path d="M5 12h14M13 5l7 7-7 7" />
                  </svg>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. DOTTED AUSTRALIA MAP + INDUSTRIES CAROUSEL */}
      <section id="industries" className="relative overflow-hidden bg-white py-16 lg:py-24">
        <Image
          src="/site/map-australia.webp"
          alt=""
          width={900}
          height={823}
          className="pointer-events-none absolute right-0 top-1/2 -translate-y-1/2 opacity-15"
        />
        <RevealOnScroll className="relative mx-auto max-w-[1280px] px-5 sm:px-6">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="font-display text-xs font-bold uppercase tracking-[0.2em] text-[#FD5523]">
                {L.industriesEyebrow}
              </p>
              <h2 className="mt-2 font-display text-3xl font-extrabold uppercase text-[#020E28] sm:text-4xl">
                {L.industriesTitle}
              </h2>
            </div>
            <div className="flex items-center gap-3">
              <button
                type="button"
                aria-label="Previous industry"
                onClick={() =>
                  setIndustryIdx((prev) => (prev - 1 + L.industries.length) % L.industries.length)
                }
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-slate-300 bg-white text-[#020E28] transition hover:border-[#FD5523] hover:bg-[#FD5523] hover:text-white"
              >
                <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                  <path d="M19 12H5M11 19l-7-7 7-7" />
                </svg>
              </button>
              <span className="min-w-[52px] text-center font-display text-sm font-extrabold text-[#020E28]">
                0{industryIdx + 1} / 0{L.industries.length}
              </span>
              <button
                type="button"
                aria-label="Next industry"
                onClick={() => setIndustryIdx((prev) => (prev + 1) % L.industries.length)}
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-slate-300 bg-white text-[#020E28] transition hover:border-[#FD5523] hover:bg-[#FD5523] hover:text-white"
              >
                <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                  <path d="M5 12h14M13 5l7 7-7 7" />
                </svg>
              </button>
            </div>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {visibleIndustries.map((ind) => (
              <div
                key={ind.name}
                className="group overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-100">
                  <Image
                    src={ind.image}
                    alt={ind.name}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover transition duration-500 group-hover:scale-105"
                  />
                  <span className="absolute bottom-3 left-3 rounded-full bg-[#020E28]/90 px-3 py-1 text-[11px] font-bold text-[#FD5523]">
                    {ind.tag}
                  </span>
                </div>
                <div className="p-6">
                  <h3 className="font-display text-lg font-extrabold text-[#020E28]">
                    {ind.name}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{ind.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </RevealOnScroll>
      </section>

      {/* 5. THE RIGHT VEHICLE FOR THE JOB */}
      <section id="Matching" className="bg-[#020E28] py-16 text-white lg:py-24">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-6">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="font-display text-xs font-bold uppercase tracking-[0.2em] text-[#FD5523]">
                {L.vehicleEyebrow}
              </p>
              <h2 className="mt-2 font-display text-3xl font-extrabold uppercase text-white sm:text-4xl">
                {L.vehicleTitle}
              </h2>
            </div>
            <p className="max-w-md text-sm text-slate-300">{L.vehicleSub}</p>
          </div>

          <div className="mt-8 flex flex-wrap gap-2">
            {VEHICLE_CLASSES.map((v) => (
              <button
                key={v.id}
                type="button"
                onClick={() => setSelectedVehicle(v)}
                className={`rounded-full px-4 py-2 text-xs font-semibold transition sm:text-sm ${
                  selectedVehicle.id === v.id
                    ? 'bg-[#FD5523] text-white shadow-lg shadow-[#FD5523]/30'
                    : 'border border-white/15 bg-white/5 text-slate-200 hover:bg-white/15'
                }`}
              >
                {v.name}
              </button>
            ))}
          </div>

          <div className="mt-8 grid items-center gap-8 rounded-3xl border border-white/10 bg-[#071738] p-6 sm:p-10 lg:grid-cols-12">
            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl bg-white/5 lg:col-span-7">
              <Image
                src={selectedVehicle.image}
                alt={selectedVehicle.name}
                fill
                sizes="(max-width: 1024px) 100vw, 55vw"
                className="object-contain p-4"
              />
            </div>
            <div className="lg:col-span-5">
              <span className="inline-block rounded-full bg-[#FD5523]/20 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#FD5523]">
                {selectedVehicle.badge}
              </span>
              <h3 className="mt-3 font-display text-2xl font-extrabold text-white sm:text-3xl">
                {selectedVehicle.name}
              </h3>
              <p className="mt-2 text-sm font-semibold text-slate-200">
                {selectedVehicle.capacity}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-slate-300">
                {selectedVehicle.bestFor}
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 rounded-full bg-[#FD5523] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#e24717]"
                >
                  {L.vehicleBookCta}
                </a>
                <Link
                  href={`${prefix}/marketplace#vehicle-classes`}
                  className="inline-flex items-center gap-2 rounded-full border border-white/20 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-white/10"
                >
                  {L.vehicleViewAllCta}
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. RADIAL PHONE-FRAME CAPABILITIES */}
      <section id="choose" className="bg-white py-16 lg:py-24">
        <RevealOnScroll className="mx-auto max-w-[1280px] px-5 sm:px-6">
          <div className="mx-auto max-w-2xl text-center">
            <p className="font-display text-xs font-bold uppercase tracking-[0.2em] text-[#FD5523]">
              {L.capEyebrow}
            </p>
            <h2 className="mt-2 font-display text-3xl font-extrabold text-[#020E28] sm:text-4xl">
              {L.capTitle}
            </h2>
          </div>

          <div className="mt-12 grid items-center gap-8 lg:grid-cols-12">
            <div className="space-y-5 lg:col-span-4">
              {L.leftCapabilities.map((cap) => (
                <div
                  key={cap.title}
                  className="relative rounded-2xl border border-slate-200 bg-[#F8FAFC] p-5 shadow-sm transition hover:border-[#FD5523]/50 hover:shadow-md"
                >
                  <div className="flex items-center gap-2.5">
                    <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-[#FD5523] shadow-[0_0_10px_#FD5523]" />
                    <h3 className="font-display text-base font-bold text-[#020E28]">{cap.title}</h3>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{cap.desc}</p>
                </div>
              ))}
            </div>

            <div className="relative mx-auto aspect-[3/4] w-full max-w-[320px] overflow-hidden rounded-3xl border-4 border-[#020E28] shadow-2xl lg:col-span-4">
              <Image
                src="/site/coordination-visual.webp"
                alt={L.capTitle}
                fill
                sizes="320px"
                className="object-cover"
              />
            </div>

            <div className="space-y-5 lg:col-span-4">
              {L.rightCapabilities.map((cap) => (
                <div
                  key={cap.title}
                  className="relative rounded-2xl border border-slate-200 bg-[#F8FAFC] p-5 shadow-sm transition hover:border-[#FD5523]/50 hover:shadow-md"
                >
                  <div className="flex items-center gap-2.5">
                    <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-[#FD5523] shadow-[0_0_10px_#FD5523]" />
                    <h3 className="font-display text-base font-bold text-[#020E28]">{cap.title}</h3>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{cap.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </RevealOnScroll>
      </section>

      {/* 7. PROBLEMS CLOX SOLVES + METRICS BAR */}
      <section id="why-clox" className="bg-[#020E28] py-16 text-white lg:py-24">
        <RevealOnScroll className="mx-auto max-w-[1280px] px-5 sm:px-6">
          <div className="mx-auto max-w-2xl text-center">
            <p className="font-display text-xs font-bold uppercase tracking-[0.2em] text-[#FD5523]">
              {L.whyEyebrow}
            </p>
            <h2 className="mt-2 font-display text-3xl font-extrabold text-white sm:text-4xl">
              {L.whyTitle}
            </h2>
          </div>

          <div className="mt-12 grid items-center gap-6 lg:grid-cols-11">
            <div className="rounded-3xl border border-white/10 bg-[#071738] p-8 lg:col-span-5">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-red-500/15 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-red-400">
                {L.legacyBadge}
              </span>
              <h3 className="mt-4 font-display text-xl font-extrabold text-white">
                {L.legacyTitle}
              </h3>
              <ul className="mt-4 space-y-3 text-sm text-slate-300">
                {L.legacyBullets.map((b) => (
                  <li key={b}>• {b}</li>
                ))}
              </ul>
            </div>

            <div className="flex items-center justify-center py-2 lg:col-span-1">
              <div className="inline-flex h-14 w-14 items-center justify-center rounded-full bg-[#FD5523] text-white shadow-[0_0_25px_rgba(253,85,35,0.65)]">
                <svg
                  className="h-6 w-6 rotate-90 lg:rotate-0"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                >
                  <path d="M5 12h14M13 5l7 7-7 7" />
                </svg>
              </div>
            </div>

            <div className="rounded-3xl border-2 border-[#FD5523] bg-[#0B1E45] p-8 shadow-[0_0_40px_rgba(253,85,35,0.18)] lg:col-span-5">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FD5523]/20 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#FD5523]">
                {L.solutionBadge}
              </span>
              <h3 className="mt-4 font-display text-xl font-extrabold text-white">
                {L.solutionTitle}
              </h3>
              <ul className="mt-4 space-y-3 text-sm text-slate-100">
                {L.solutionBullets.map((b) => (
                  <li key={b}>• {b}</li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-10 grid grid-cols-2 gap-4 rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-sm sm:p-8 lg:grid-cols-4">
            {L.metrics.map((m) => (
              <div key={m.label} className="text-center">
                <div className="font-display text-3xl font-extrabold text-[#FD5523] sm:text-4xl">
                  {m.value}
                </div>
                <div className="mt-1 text-xs font-semibold uppercase tracking-wider text-slate-300">
                  {m.label}
                </div>
              </div>
            ))}
          </div>
        </RevealOnScroll>
      </section>

      {/* 8. OPERATIONS TABS */}
      <section id="operations" className="bg-[#ECF0F1]/70 py-16 lg:py-24">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-6">
          <div className="mx-auto max-w-3xl text-center">
            <p className="font-display text-xs font-bold uppercase tracking-[0.2em] text-[#FD5523]">
              {L.opsEyebrow}
            </p>
            <h2 className="mt-2 font-display text-3xl font-extrabold text-[#020E28] sm:text-4xl">
              {L.opsTitle}
            </h2>
            <div className="mt-7 inline-flex rounded-full border border-slate-300 bg-white p-1.5 shadow-sm">
              <button
                type="button"
                onClick={() => setOpsTab('shippers')}
                className={`rounded-full px-6 py-2.5 text-sm font-semibold transition ${
                  opsTab === 'shippers'
                    ? 'bg-[#FD5523] text-white shadow'
                    : 'text-[#020E28] hover:text-[#FD5523]'
                }`}
              >
                {L.tabShippers}
              </button>
              <button
                type="button"
                onClick={() => setOpsTab('carriers')}
                className={`rounded-full px-6 py-2.5 text-sm font-semibold transition ${
                  opsTab === 'carriers'
                    ? 'bg-[#FD5523] text-white shadow'
                    : 'text-[#020E28] hover:text-[#FD5523]'
                }`}
              >
                {L.tabCarriers}
              </button>
            </div>
          </div>

          <div className="mt-12 grid items-center gap-10 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-10 lg:grid-cols-2">
            <div className="relative aspect-[16/10] overflow-hidden rounded-2xl">
              <Image
                src={
                  opsTab === 'shippers'
                    ? '/site/about-freight-1.webp'
                    : '/site/operations-carrier.webp'
                }
                alt={opsTab === 'shippers' ? L.shippersTitle : L.carriersTitle}
                fill
                sizes="(max-width: 1024px) 100vw, 48vw"
                className="object-cover"
              />
            </div>

            <div>
              {opsTab === 'shippers' ? (
                <>
                  <h3 className="font-display text-2xl font-extrabold text-[#020E28]">
                    {L.shippersTitle}
                  </h3>
                  <p className="mt-3 text-slate-600">{L.shippersBody}</p>
                  <ul className="mt-5 space-y-3 text-sm text-slate-700">
                    {L.shippersBullets.map((b) => (
                      <li key={b}>✓ {b}</li>
                    ))}
                  </ul>
                </>
              ) : (
                <>
                  <h3 className="font-display text-2xl font-extrabold text-[#020E28]">
                    {L.carriersTitle}
                  </h3>
                  <p className="mt-3 text-slate-600">{L.carriersBody}</p>
                  <ul className="mt-5 space-y-3 text-sm text-slate-700">
                    {L.carriersBullets.map((b) => (
                      <li key={b}>✓ {b}</li>
                    ))}
                  </ul>
                </>
              )}
              <div className="mt-7 flex flex-wrap gap-3">
                <a
                  href={portalUrl}
                  className="inline-flex items-center gap-2 rounded-full bg-[#FD5523] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#e24717]"
                >
                  {L.openOpsPortal}
                </a>
                <Link
                  href={`${prefix}/contact#enquiry-form`}
                  className="inline-flex items-center gap-2 rounded-full border border-slate-300 px-6 py-3 text-sm font-semibold text-[#020E28] transition hover:border-[#FD5523] hover:text-[#FD5523]"
                >
                  {L.enquireNow}
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 9. 4-STEP DIGITAL SHIPPING JOURNEY */}
      <section id="Journey" className="bg-white py-16 lg:py-24">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-6">
          <div className="mx-auto max-w-2xl text-center">
            <p className="font-display text-xs font-bold uppercase tracking-[0.2em] text-[#FD5523]">
              {L.journeyEyebrow}
            </p>
            <h2 className="mt-2 font-display text-3xl font-extrabold uppercase text-[#020E28] sm:text-4xl">
              {L.journeyTitle}
            </h2>
          </div>

          <div className="relative mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-[12%] right-[12%] top-20 hidden border-t-2 border-dashed border-[#FD5523]/40 lg:block"
            />
            {L.journeySteps.map((item) => (
              <div key={item.step} className="group relative flex flex-col items-center text-center">
                <div className="relative h-36 w-36 overflow-hidden rounded-full border-4 border-white shadow-xl ring-2 ring-[#FD5523]/30 transition duration-500 group-hover:ring-[#FD5523]">
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    sizes="144px"
                    className="object-cover transition duration-500 group-hover:scale-110"
                  />
                </div>
                <span className="mt-4 font-display text-3xl font-extrabold text-transparent [-webkit-text-stroke:1.5px_#FD5523]">
                  {item.step}
                </span>
                <h3 className="mt-1 font-display text-lg font-extrabold text-[#020E28]">
                  {item.title}
                </h3>
                <p className="mt-1 text-xs font-semibold text-[#FD5523]">{item.subtitle}</p>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 10. FAQ PREVIEW */}
      <section id="faq" className="bg-[#ECF0F1]/70 py-16 lg:py-24">
        <div className="mx-auto grid max-w-[1280px] items-start gap-12 px-5 sm:px-6 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="font-display text-xs font-bold uppercase tracking-[0.2em] text-[#FD5523]">
              {L.faqEyebrow}
            </p>
            <h2 className="mt-2 font-display text-3xl font-extrabold text-[#020E28] sm:text-4xl">
              {L.faqTitle}
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-slate-600">{L.faqBody}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href={`${prefix}/faq`}
                className="inline-flex items-center gap-2 rounded-full bg-[#020E28] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#133A6B]"
              >
                {L.viewAllFaqs}
              </Link>
              <a
                href={SITE_CONTACT.phoneHref}
                className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-[#020E28] transition hover:border-[#FD5523] hover:text-[#FD5523]"
              >
                {site.nav.callUs}: {SITE_CONTACT.phoneDisplay}
              </a>
            </div>
            <div className="relative mt-8 hidden aspect-[4/3] w-72 overflow-hidden rounded-2xl lg:block">
              <Image
                src="/site/red-container.webp"
                alt="Freight container"
                fill
                sizes="288px"
                className="object-contain"
              />
            </div>
          </div>

          <div className="space-y-3 lg:col-span-7">
            {L.faqs.slice(0, 5).map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={item.question}
                  className="overflow-hidden rounded-2xl border border-slate-200 bg-white"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left font-display text-base font-bold text-[#020E28]"
                  >
                    <span>{item.question}</span>
                    <span className="shrink-0 text-xl font-bold text-[#FD5523]">
                      {isOpen ? '−' : '+'}
                    </span>
                  </button>
                  {isOpen ? (
                    <div className="border-t border-slate-100 px-5 pb-5 pt-3 text-sm leading-relaxed text-slate-600">
                      {item.answer}
                    </div>
                  ) : null}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 11. INLINE CONTACT / BOOK-A-LOAD SECTION */}
      <section id="contact" className="bg-white py-16 lg:py-24">
        <div className="mx-auto grid max-w-[1280px] gap-12 px-5 sm:px-6 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="font-display text-xs font-bold uppercase tracking-[0.2em] text-[#FD5523]">
              {L.contactEyebrow}
            </p>
            <h2 className="mt-2 font-display text-3xl font-extrabold text-[#020E28] sm:text-4xl">
              {L.contactTitle}
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-slate-600">{L.contactBody}</p>
            <div className="mt-6 space-y-3 rounded-3xl border border-slate-200 bg-[#F8FAFC] p-6 text-sm">
              <div>
                <div className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                  {L.phoneLabel}
                </div>
                <a href={SITE_CONTACT.phoneHref} className="font-bold text-[#020E28] hover:text-[#FD5523]">
                  {SITE_CONTACT.phoneDisplay}
                </a>
              </div>
              <div>
                <div className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                  {L.emailLabel}
                </div>
                <a href={SITE_CONTACT.emailHref} className="font-bold text-[#020E28] hover:text-[#FD5523]">
                  {SITE_CONTACT.email}
                </a>
              </div>
              <div>
                <div className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                  {L.hoursLabel}
                </div>
                <div className="text-slate-700">{SITE_CONTACT.hours}</div>
              </div>
            </div>
          </div>

          <div className="rounded-3xl border border-slate-200 bg-[#F8FAFC] p-6 sm:p-8 lg:col-span-7">
            <ContactEnquiryForm locale={locale} />
          </div>
        </div>
      </section>
    </>
  );
}
