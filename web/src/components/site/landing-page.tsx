'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import type { AppLocale } from '@/locales';
import {
  FAQ_ITEMS,
  JOURNEY_STEPS,
  SITE_CONTACT,
  VEHICLE_CLASSES,
} from './site-config';
import { ContactEnquiryForm } from './contact-form';
import { RevealOnScroll } from './reveal-on-scroll';

const MARQUEE_ITEMS = [
  { text: 'Full Truckload Freight', outline: false },
  { text: 'Protected Upfront Payments', outline: true },
  { text: 'Heavy Haulage & Oversize', outline: false },
  { text: 'Transparent Carrier Bidding', outline: true },
  { text: 'Fleet Management Suite', outline: false },
  { text: 'Vetted Australian Operators', outline: true },
] as const;

const METRICS = [
  { value: '4×', label: 'Faster Dispatch' },
  { value: '0', label: 'Manual Broker Errors' },
  { value: '100%', label: 'Upfront Payment Protection' },
  { value: '24/7', label: 'Live Milestone Visibility' },
] as const;

const HERO_SLIDES = [
  {
    eyebrow: 'Full-Load Road Freight · Australia',
    title: 'AUSTRALIA’S DIGITAL FULL-LOAD FREIGHT MARKETPLACE',
    subtitle:
      'Post a full load, compare transparent bids from vetted heavy-vehicle operators, and track every kilometre with Protected Upfront Payments.',
    image: '/site/hero-slide-1.webp',
  },
  {
    eyebrow: 'Direct Carrier Access',
    title: 'MOVE YOUR GOODS QUICKLY & SECURELY',
    subtitle:
      'Connect directly with verified Australian transport fleets — from 1T Utes and Rigid Trucks to B-Doubles and Oversize Heavy Haulage.',
    image: '/site/hero-slide-2.webp',
  },
  {
    eyebrow: 'Zero Broker Friction',
    title: 'FREIGHT WITHOUT THE FRICTION',
    subtitle:
      'Replace spreadsheets, phone tag, and opaque broker markups with one digital workflow from booking to Sign-on-Glass POD.',
    image: '/site/hero-slide-3.webp',
  },
  {
    eyebrow: 'Marketplace + Fleet Management',
    title: 'ONE CONNECTED FREIGHT ECOSYSTEM',
    subtitle:
      'Built for corporate senders and transport companies alike — uniting live load matching, compliance tracking, and fleet analytics.',
    image: '/site/hero-slide-4.webp',
  },
] as const;

const CAPABILITIES = [
  {
    title: 'Smart Carrier Matching',
    desc: 'Match every consignment to the right heavy-vehicle class, load capability, and corridor automatically.',
  },
  {
    title: 'Transparent Bidding',
    desc: 'Compare itemised inc-GST bids from vetted carriers side by side with zero hidden brokerage markups.',
  },
  {
    title: 'Live GPS Tracking',
    desc: 'Real-time milestone updates, approaching-arrival alerts, and clear visibility from pickup to delivery.',
  },
  {
    title: 'Protected Upfront Payments',
    desc: 'Sender funds are secured upfront via Stripe before dispatch and released cleanly upon digital POD.',
  },
  {
    title: 'Document & Compliance Hub',
    desc: 'Centralised ABN, RWC, COI, and driver licence verification keeping every trip audit-ready.',
  },
];

type LandingPageProps = {
  locale: AppLocale;
  portalUrl: string;
};

export function LandingPage({ locale, portalUrl }: LandingPageProps) {
  const prefix = `/${locale}`;
  const [slideIdx, setSlideIdx] = useState(0);
  const [selectedVehicle, setSelectedVehicle] = useState(VEHICLE_CLASSES[0]);
  const [opsTab, setOpsTab] = useState<'shippers' | 'carriers'>('shippers');
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setSlideIdx((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6500);
    return () => clearInterval(timer);
  }, []);

  const currentSlide = HERO_SLIDES[slideIdx];

  return (
    <>
      {/* 1. HERO CAROUSEL */}
      <section id="home" className="relative min-h-[600px] overflow-hidden bg-[#020E28] text-white lg:min-h-[680px]">
        {HERO_SLIDES.map((slide, idx) => (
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

        {/* Subtle ghost watermark matching reference hero */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 select-none overflow-hidden text-center font-display text-[20vw] font-extrabold uppercase leading-none tracking-tighter text-white/[0.04]"
        >
          LOGISTICS
        </div>

        <div className="relative mx-auto flex min-h-[600px] max-w-[1280px] flex-col justify-center px-5 py-20 sm:px-6 lg:min-h-[680px]">
          <div key={slideIdx} className="max-w-3xl animate-hero-fade-up">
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
                className="inline-flex items-center gap-2 rounded-lg bg-[#FD5523] px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-[#FD5523]/30 transition hover:-translate-y-0.5 hover:bg-[#e24717]"
              >
                <span>Book a Load Direct</span>
                <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                  <path d="M5 12h14M13 5l7 7-7 7" />
                </svg>
              </a>
              <a
                href={portalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-white/25 bg-white/10 px-6 py-3.5 text-sm font-semibold text-white backdrop-blur-sm transition hover:bg-white/20"
              >
                <span>Open Portal</span>
              </a>
            </div>
          </div>

          {/* Slide controls: dots + prev/next arrows */}
          <div className="mt-12 flex items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              {HERO_SLIDES.map((s, idx) => (
                <button
                  key={s.title}
                  type="button"
                  aria-label={`Show slide ${idx + 1}`}
                  onClick={() => setSlideIdx(idx)}
                  className={`h-2 rounded-full transition-all ${
                    idx === slideIdx ? 'w-10 bg-[#FD5523]' : 'w-2.5 bg-white/35 hover:bg-white/60'
                  }`}
                />
              ))}
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                aria-label="Previous slide"
                onClick={() =>
                  setSlideIdx((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length)
                }
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white backdrop-blur-sm transition hover:border-[#FD5523] hover:bg-[#FD5523]"
              >
                <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                  <path d="M19 12H5M11 19l-7-7 7-7" />
                </svg>
              </button>
              <button
                type="button"
                aria-label="Next slide"
                onClick={() => setSlideIdx((prev) => (prev + 1) % HERO_SLIDES.length)}
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white backdrop-blur-sm transition hover:border-[#FD5523] hover:bg-[#FD5523]"
              >
                <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                  <path d="M5 12h14M13 5l7 7-7 7" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ANIMATED MARQUEE TICKER BANNER */}
      <div
        aria-hidden="true"
        className="overflow-hidden border-y border-slate-200 bg-[#020E28] py-4 text-white"
      >
        <div className="clox-marquee-track flex items-center gap-10">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
            <div key={`${item.text}-${idx}`} className="flex shrink-0 items-center gap-10">
              <span
                className={`font-display text-lg font-extrabold uppercase tracking-wider sm:text-2xl ${
                  item.outline ? 'text-transparent [-webkit-text-stroke:1px_rgba(255,255,255,0.55)]' : 'text-white'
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
          className="pointer-events-none absolute -left-6 top-8 hidden opacity-85 lg:block animate-about-float"
        />
        <RevealOnScroll className="mx-auto grid max-w-[1280px] items-center gap-12 px-5 sm:px-6 lg:grid-cols-2">
          <div className="grid grid-cols-2 gap-4">
            <div className="relative aspect-[4/5] overflow-hidden rounded-2xl shadow-lg">
              <Image
                src="/site/about-freight-1.webp"
                alt="Australian full-load road freight operations"
                fill
                sizes="(max-width: 1024px) 50vw, 28vw"
                className="object-cover"
              />
            </div>
            <div className="relative mt-8 aspect-[4/5] overflow-hidden rounded-2xl shadow-lg">
              <Image
                src="/site/about-freight-2.webp"
                alt="Heavy vehicle fleet logistics in Australia"
                fill
                sizes="(max-width: 1024px) 50vw, 28vw"
                className="object-cover"
              />
            </div>
          </div>

          <div>
            <p className="font-display text-xs font-bold uppercase tracking-[0.2em] text-[#FD5523]">
              About CLOX
            </p>
            <h2 className="mt-2 font-display text-3xl font-extrabold text-[#020E28] sm:text-4xl">
              Australia&apos;s Digital Full-Load Freight Marketplace
            </h2>
            <p className="mt-4 leading-relaxed text-slate-600">
              CLOX modernises commercial road freight across Australia by connecting
              corporate shippers directly with vetted independent carriers and fleets —
              backed by transparent pricing, structured compliance, and protected upfront
              payments.
            </p>

            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              <div className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-5">
                <h3 className="font-display text-base font-bold text-[#020E28]">Our Vision</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  A transparent, connected Australian road-freight network where every full
                  load moves efficiently with zero middleman friction.
                </p>
              </div>
              <div className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-5">
                <h3 className="font-display text-base font-bold text-[#020E28]">Our Mission</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  Empower senders and transport operators with direct bidding, digital
                  compliance, live visibility, and reliable settlement.
                </p>
              </div>
            </div>

            <div className="mt-7 flex flex-wrap gap-4">
              <Link
                href={`${prefix}/about`}
                className="inline-flex items-center gap-2 rounded-lg bg-[#020E28] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#133A6B]"
              >
                <span>Read More About Us</span>
                <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                  <path d="M5 12h14M13 5l7 7-7 7" />
                </svg>
              </Link>
              <Link
                href={`${prefix}/how-it-works`}
                className="inline-flex items-center gap-2 rounded-lg border border-slate-300 px-5 py-3 text-sm font-semibold text-[#020E28] transition hover:border-[#FD5523] hover:text-[#FD5523]"
              >
                <span>How CLOX Works</span>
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
              Core Platform
            </p>
            <h2 className="mt-2 font-display text-3xl font-extrabold text-[#020E28] sm:text-4xl">
              What We Offer
            </h2>
            <p className="mt-3 text-slate-600">
              Two purpose-built pillars working seamlessly together for Australian freight.
            </p>
          </div>

          <div className="mt-12 grid gap-8 lg:grid-cols-2">
            <div className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-8 shadow-sm transition hover:shadow-xl">
              <div>
                <span className="inline-flex rounded-lg bg-[#FD5523]/10 px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#FD5523]">
                  For Senders &amp; Carriers
                </span>
                <h3 className="mt-4 font-display text-2xl font-extrabold text-[#020E28]">
                  CLOX Marketplace
                </h3>
                <p className="mt-3 leading-relaxed text-slate-600">
                  Post full-load consignments, compare transparent carrier bids side by side,
                  lock in Protected Upfront Payments, and track every load to digital POD.
                </p>
                <ul className="mt-5 space-y-2.5 text-sm text-slate-700">
                  <li className="flex items-center gap-2.5">
                    <span className="h-2 w-2 rounded-full bg-[#FD5523]" />
                    Full-load classes from 1T Utes to B-Doubles &amp; Oversize
                  </li>
                  <li className="flex items-center gap-2.5">
                    <span className="h-2 w-2 rounded-full bg-[#FD5523]" />
                    Vetted ABN, RWC, and COI compliance checks
                  </li>
                  <li className="flex items-center gap-2.5">
                    <span className="h-2 w-2 rounded-full bg-[#FD5523]" />
                    Sign-on-Glass POD &amp; automated Stripe settlement
                  </li>
                </ul>
              </div>
              <div className="mt-7">
                <Link
                  href={`${prefix}/marketplace`}
                  className="inline-flex items-center gap-2 font-semibold text-[#FD5523] transition hover:gap-3"
                >
                  <span>Explore Marketplace</span>
                  <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                    <path d="M5 12h14M13 5l7 7-7 7" />
                  </svg>
                </Link>
              </div>
            </div>

            <div className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-[#020E28] p-8 text-white shadow-sm transition hover:shadow-xl">
              <div>
                <span className="inline-flex rounded-lg bg-[#FD5523]/20 px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#FD5523]">
                  For Transport Companies
                </span>
                <h3 className="mt-4 font-display text-2xl font-extrabold text-white">
                  Fleet Management
                </h3>
                <p className="mt-3 leading-relaxed text-slate-300">
                  Manage your entire fleet in one centralised workspace — vehicles, GVM/GCM
                  specs, RWC &amp; COI expiry tracking, driver scheduling, and utilisation
                  analytics.
                </p>
                <ul className="mt-5 space-y-2.5 text-sm text-slate-200">
                  <li className="flex items-center gap-2.5">
                    <span className="h-2 w-2 rounded-full bg-[#FD5523]" />
                    Centralised vehicle registry with compliance alerts
                  </li>
                  <li className="flex items-center gap-2.5">
                    <span className="h-2 w-2 rounded-full bg-[#FD5523]" />
                    Driver hub, licence tracking &amp; availability calendar
                  </li>
                  <li className="flex items-center gap-2.5">
                    <span className="h-2 w-2 rounded-full bg-[#FD5523]" />
                    Fleet utilisation, idle-time &amp; margin analytics
                  </li>
                </ul>
              </div>
              <div className="mt-7">
                <Link
                  href={`${prefix}/fleet-management`}
                  className="inline-flex items-center gap-2 font-semibold text-[#FD5523] transition hover:gap-3"
                >
                  <span>Explore Fleet Management</span>
                  <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                    <path d="M5 12h14M13 5l7 7-7 7" />
                  </svg>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. THE RIGHT VEHICLE FOR THE JOB */}
      <section id="Matching" className="bg-[#020E28] py-16 text-white lg:py-24">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-6">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="font-display text-xs font-bold uppercase tracking-[0.2em] text-[#FD5523]">
                Vehicle Class Matching
              </p>
              <h2 className="mt-2 font-display text-3xl font-extrabold uppercase text-white sm:text-4xl">
                The Right Vehicle for the Job
              </h2>
            </div>
            <p className="max-w-md text-sm text-slate-300">
              Select a vehicle class below to see payload guidelines and ideal full-load use
              cases supported on CLOX.
            </p>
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

          <div className="mt-8 grid items-center gap-8 rounded-2xl border border-white/10 bg-[#071738] p-6 sm:p-10 lg:grid-cols-12">
            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl bg-white/5 lg:col-span-7">
              <Image
                src={selectedVehicle.image}
                alt={selectedVehicle.name}
                fill
                sizes="(max-width: 1024px) 100vw, 55vw"
                className="object-contain p-4"
              />
            </div>
            <div className="lg:col-span-5">
              <span className="inline-block rounded-md bg-[#FD5523]/20 px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#FD5523]">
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
                  className="inline-flex items-center gap-2 rounded-lg bg-[#FD5523] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#e24717]"
                >
                  Book This Vehicle
                </a>
                <Link
                  href={`${prefix}/marketplace#vehicle-classes`}
                  className="inline-flex items-center gap-2 rounded-lg border border-white/20 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-white/10"
                >
                  View All Classes
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. INTELLIGENT FREIGHT COORDINATION */}
      <section id="choose" className="bg-white py-16 lg:py-24">
        <div className="mx-auto grid max-w-[1280px] items-center gap-12 px-5 sm:px-6 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="font-display text-xs font-bold uppercase tracking-[0.2em] text-[#FD5523]">
              Platform Capabilities
            </p>
            <h2 className="mt-2 font-display text-3xl font-extrabold text-[#020E28] sm:text-4xl">
              Intelligent Freight Coordination, End to End
            </h2>
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {CAPABILITIES.map((cap, i) => (
                <div
                  key={cap.title}
                  className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-5 transition hover:border-[#FD5523]/40"
                >
                  <span className="font-display text-xs font-extrabold text-[#FD5523]">
                    0{i + 1}
                  </span>
                  <h3 className="mt-1.5 font-display text-base font-bold text-[#020E28]">
                    {cap.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{cap.desc}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl shadow-xl lg:col-span-5">
            <Image
              src="/site/coordination-visual.webp"
              alt="CLOX digital freight coordination"
              fill
              sizes="(max-width: 1024px) 100vw, 40vw"
              className="object-cover"
            />
          </div>
        </div>
      </section>

      {/* 6. PROBLEMS CLOX SOLVES + METRICS BAR */}
      <section id="why-clox" className="bg-[#ECF0F1]/70 py-16 lg:py-24">
        <RevealOnScroll className="mx-auto max-w-[1280px] px-5 sm:px-6">
          <div className="mx-auto max-w-2xl text-center">
            <p className="font-display text-xs font-bold uppercase tracking-[0.2em] text-[#FD5523]">
              Why CLOX
            </p>
            <h2 className="mt-2 font-display text-3xl font-extrabold text-[#020E28] sm:text-4xl">
              Problems CLOX Solves
            </h2>
          </div>

          <div className="mt-12 grid gap-8 md:grid-cols-2">
            <div className="rounded-2xl border border-slate-200 bg-white p-8">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-red-50 px-3 py-1 text-xs font-bold uppercase tracking-wider text-red-600">
                ✕ Legacy Freight Coordination
              </span>
              <h3 className="mt-4 font-display text-xl font-extrabold text-[#020E28]">
                Manual Data Entry &amp; Fragmented Phone Calls
              </h3>
              <ul className="mt-4 space-y-3 text-sm text-slate-600">
                <li>• Hours spent chasing phone quotes across disconnected brokers</li>
                <li>• Opaque margins with unclear carrier pricing and surcharges</li>
                <li>• Paper dockets, delayed PODs, and 30–60 day payment cycles</li>
                <li>• Compliance certificates scattered across emails and spreadsheets</li>
              </ul>
            </div>

            <div className="rounded-2xl border-2 border-[#FD5523] bg-white p-8 shadow-xl shadow-[#FD5523]/10">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FD5523]/15 px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#FD5523]">
                ✓ The CLOX Solution
              </span>
              <h3 className="mt-4 font-display text-xl font-extrabold text-[#020E28]">
                Data-Driven Insights &amp; Direct Execution
              </h3>
              <ul className="mt-4 space-y-3 text-sm text-slate-700">
                <li>• One digital load posting broadcast directly to verified fleets</li>
                <li>• Side-by-side transparent inc-GST carrier bids</li>
                <li>• Upfront protected payment with instant digital Sign-on-Glass POD</li>
                <li>• Automated RWC, COI, and driver licence expiry tracking in one hub</li>
              </ul>
            </div>
          </div>

          {/* Glowing metrics bar matching reference */}
          <div className="mt-10 grid grid-cols-2 gap-4 rounded-2xl bg-[#020E28] p-6 text-white shadow-xl sm:p-8 lg:grid-cols-4">
            {METRICS.map((m) => (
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

      {/* 7. OPERATIONS TABS (FOR SHIPPERS / FOR CARRIERS) */}
      <section id="operations" className="bg-[#020E28] py-16 text-white lg:py-24">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-6">
          <div className="mx-auto max-w-3xl text-center">
            <p className="font-display text-xs font-bold uppercase tracking-[0.2em] text-[#FD5523]">
              Connected Ecosystem
            </p>
            <h2 className="mt-2 font-display text-3xl font-extrabold text-white sm:text-4xl">
              Replace Manual Freight Coordination With One Digital Platform.
            </h2>
            <div className="mt-7 inline-flex rounded-xl border border-white/15 bg-white/5 p-1">
              <button
                type="button"
                onClick={() => setOpsTab('shippers')}
                className={`rounded-lg px-6 py-2.5 text-sm font-semibold transition ${
                  opsTab === 'shippers'
                    ? 'bg-[#FD5523] text-white'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                For Shippers
              </button>
              <button
                type="button"
                onClick={() => setOpsTab('carriers')}
                className={`rounded-lg px-6 py-2.5 text-sm font-semibold transition ${
                  opsTab === 'carriers'
                    ? 'bg-[#FD5523] text-white'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                For Carriers
              </button>
            </div>
          </div>

          <div className="mt-12 grid items-center gap-10 lg:grid-cols-2">
            <div className="relative aspect-[16/10] overflow-hidden rounded-2xl border border-white/10">
              <Image
                src={
                  opsTab === 'shippers'
                    ? '/site/about-freight-1.webp'
                    : '/site/operations-carrier.webp'
                }
                alt={opsTab === 'shippers' ? 'CLOX for corporate shippers' : 'CLOX for transport carriers'}
                fill
                sizes="(max-width: 1024px) 100vw, 48vw"
                className="object-cover"
              />
            </div>

            <div>
              {opsTab === 'shippers' ? (
                <>
                  <h3 className="font-display text-2xl font-extrabold text-white">
                    Built for Corporate Senders &amp; Logistics Managers
                  </h3>
                  <p className="mt-3 text-slate-300">
                    Publish full-load consignments in minutes, compare verified carrier quotes,
                    and monitor every delivery from pickup to receiver signature.
                  </p>
                  <ul className="mt-5 space-y-3 text-sm text-slate-200">
                    <li>✓ Verified Australian operators with active RWC &amp; COI</li>
                    <li>✓ Clear inc-GST pricing with no surprise broker fees</li>
                    <li>✓ Live trip milestones &amp; downloadable digital POD</li>
                  </ul>
                </>
              ) : (
                <>
                  <h3 className="font-display text-2xl font-extrabold text-white">
                    Built for Carriers, Fleets &amp; Owner-Drivers
                  </h3>
                  <p className="mt-3 text-slate-300">
                    Access verified commercial full loads matching your exact vehicle classes,
                    reduce empty backloads, and manage your entire fleet in one place.
                  </p>
                  <ul className="mt-5 space-y-3 text-sm text-slate-200">
                    <li>✓ Protected upfront payment — no chasing overdue invoices</li>
                    <li>✓ Full Fleet Management suite included at launch</li>
                    <li>✓ Fair vehicle-class rate floors protecting operator margins</li>
                  </ul>
                </>
              )}
              <div className="mt-7 flex flex-wrap gap-3">
                <a
                  href={portalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg bg-[#FD5523] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#e24717]"
                >
                  Open Operations Portal
                </a>
                <Link
                  href={`${prefix}/registry`}
                  className="inline-flex items-center gap-2 rounded-lg border border-white/20 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
                >
                  Join Early Access Registry
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 8. 4-STEP DIGITAL SHIPPING JOURNEY */}
      <section id="Journey" className="bg-white py-16 lg:py-24">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-6">
          <div className="mx-auto max-w-2xl text-center">
            <p className="font-display text-xs font-bold uppercase tracking-[0.2em] text-[#FD5523]">
              How It Works
            </p>
            <h2 className="mt-2 font-display text-3xl font-extrabold uppercase text-[#020E28] sm:text-4xl">
              The Digital Shipping Journey
            </h2>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {JOURNEY_STEPS.map((item) => (
              <div
                key={item.step}
                className="group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-100">
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-cover transition duration-500 group-hover:scale-105"
                  />
                  <span className="absolute left-3 top-3 rounded-md bg-[#020E28]/90 px-2.5 py-1 font-display text-xs font-bold text-[#FD5523]">
                    STEP {item.step}
                  </span>
                </div>
                <div className="p-5">
                  <h3 className="font-display text-lg font-extrabold text-[#020E28]">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-xs font-semibold text-[#FD5523]">{item.subtitle}</p>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 9. FAQ PREVIEW */}
      <section id="faq" className="bg-[#ECF0F1]/70 py-16 lg:py-24">
        <div className="mx-auto grid max-w-[1280px] items-start gap-12 px-5 sm:px-6 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="font-display text-xs font-bold uppercase tracking-[0.2em] text-[#FD5523]">
              Common Questions
            </p>
            <h2 className="mt-2 font-display text-3xl font-extrabold text-[#020E28] sm:text-4xl">
              Frequently Asked Questions About Moving Freight With CLOX
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-slate-600">
              Need more detail on compliance, Protected Upfront Payments, or Fleet
              Management? Visit our full FAQ or speak directly with our team.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href={`${prefix}/faq`}
                className="inline-flex items-center gap-2 rounded-lg bg-[#020E28] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#133A6B]"
              >
                View All FAQs
              </Link>
              <a
                href={SITE_CONTACT.phoneHref}
                className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-[#020E28] transition hover:border-[#FD5523] hover:text-[#FD5523]"
              >
                Call {SITE_CONTACT.phoneDisplay}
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
            {FAQ_ITEMS.slice(0, 5).map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={item.question}
                  className="overflow-hidden rounded-xl border border-slate-200 bg-white"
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

      {/* 10. INLINE CONTACT / BOOK-A-LOAD SECTION */}
      <section id="contact" className="bg-white py-16 lg:py-24">
        <div className="mx-auto grid max-w-[1280px] gap-12 px-5 sm:px-6 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="font-display text-xs font-bold uppercase tracking-[0.2em] text-[#FD5523]">
              Start Moving Freight
            </p>
            <h2 className="mt-2 font-display text-3xl font-extrabold text-[#020E28] sm:text-4xl">
              Book a Load or Talk to the CLOX Team
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-slate-600">
              Tell us about your upcoming consignment, fleet onboarding, or enterprise
              logistics requirements. Our Australian team responds within one business day.
            </p>
            <div className="mt-6 space-y-3 rounded-2xl border border-slate-200 bg-[#F8FAFC] p-6 text-sm">
              <div>
                <div className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                  Phone
                </div>
                <a href={SITE_CONTACT.phoneHref} className="font-bold text-[#020E28] hover:text-[#FD5523]">
                  {SITE_CONTACT.phoneDisplay}
                </a>
              </div>
              <div>
                <div className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                  Email
                </div>
                <a href={SITE_CONTACT.emailHref} className="font-bold text-[#020E28] hover:text-[#FD5523]">
                  {SITE_CONTACT.email}
                </a>
              </div>
              <div>
                <div className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                  Hours
                </div>
                <div className="text-slate-700">{SITE_CONTACT.hours}</div>
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-[#F8FAFC] p-6 sm:p-8 lg:col-span-7">
            <ContactEnquiryForm locale={locale} />
          </div>
        </div>
      </section>
    </>
  );
}
