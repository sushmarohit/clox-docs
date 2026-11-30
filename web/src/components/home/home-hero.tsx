'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import type { HomeSectionProps } from '@/components/home/types';
import { heroSlides } from '@/components/home/types';
import { registryPath, senderPostJobHref } from '@/lib/registry-path';

export function HomeHero({ copy, locale }: HomeSectionProps) {
  const [slide, setSlide] = useState(0);
  const senderCtaTarget = senderPostJobHref(locale);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setSlide((current) => (current + 1) % heroSlides.length);
    }, 8000);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <section
      id="banner"
      className="relative isolate flex min-h-[640px] items-center overflow-hidden bg-clox-navy pt-[170px] text-center text-white sm:min-h-screen sm:pt-[220px] xl:items-start xl:pt-[200px] 2xl:pt-[220px] 3xl:min-h-[100svh] 3xl:items-center 3xl:pt-[240px]"
    >
      <div className="absolute inset-0 z-0 overflow-hidden bg-clox-navy" aria-hidden>
        {heroSlides.map((item, index) => (
          <div
            key={item.image}
            className={`absolute inset-0 overflow-hidden transition-opacity duration-[1500ms] ease-in-out ${
              index === slide ? 'opacity-100' : 'opacity-0'
            }`}
          >
            <img
              src={item.image}
              alt=""
              className="pointer-events-none h-[112%] w-[112%] max-w-none -translate-x-[6%] -translate-y-[6%] object-cover object-[center_28%] blur-[1.5px] sm:object-center sm:blur-[1px]"
              decoding="async"
              fetchPriority={index === 0 ? 'high' : 'auto'}
            />
          </div>
        ))}
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-[rgba(5,20,40,0.45)] to-[rgba(0,7,17,0.58)] sm:from-black/70 sm:via-[rgba(5,20,40,0.52)] sm:to-[rgba(0,7,17,0.58)] xl:from-black/78 xl:via-[rgba(5,20,40,0.62)] xl:to-[rgba(0,7,17,0.62)]" />
        <div className="pointer-events-none absolute inset-0 shadow-[inset_0_0_80px_rgba(0,7,17,0.55)]" />
      </div>

      <div className="clox-container relative z-10 animate-hero-fade-up pb-16 pt-6 sm:pb-20 sm:pt-8 xl:pb-24 xl:pt-10 3xl:pb-28">
        <div className="mx-auto w-full max-w-[900px] xl:max-w-[1040px] 2xl:max-w-[1200px] 3xl:max-w-[1320px]">
        <h1 className="mx-auto mb-6 max-w-[21rem] rounded-2xl border border-clox-orange/40 bg-clox-navy/90 px-4 py-2.5 text-center text-[1.1rem] font-bold leading-snug tracking-[0.02em] text-clox-orange shadow-[0_8px_24px_rgba(0,0,0,0.45)] [text-wrap:balance] backdrop-blur-md sm:mb-8 sm:max-w-[34rem] sm:px-5 sm:py-3 sm:text-[1.2rem] sm:tracking-[0.03em] md:inline-block md:max-w-[40rem] md:rounded-full md:border-clox-orange/55 md:bg-clox-navy/80 md:px-6 md:py-2.5 md:text-[1.25rem] xl:mb-10 xl:max-w-none xl:px-8 xl:py-3 xl:text-[1.35rem] xl:tracking-[0.04em] 3xl:text-[1.45rem]">
          {copy.tagline}
        </h1>

        <div className="relative mx-auto mb-6 flex min-h-[210px] w-full items-center justify-center sm:mb-8 sm:min-h-[250px] xl:mb-10 xl:min-h-[280px] 3xl:mb-12 3xl:min-h-[320px]">
          {heroSlides.map((item, index) => {
            const active = index === slide;
            return (
              <div
                key={item.image}
                className={`w-full transition-all duration-1000 ease-in-out ${
                  active
                    ? 'relative translate-y-0 opacity-100'
                    : 'pointer-events-none absolute inset-x-0 top-0 translate-y-5 opacity-0'
                }`}
                aria-hidden={!active}
              >
                <p className="mb-4 text-[1.75rem] font-extrabold leading-tight [text-shadow:0_4px_20px_rgba(0,0,0,0.55)] sm:mb-6 sm:text-[2.2rem] lg:text-[3.2rem] xl:mb-7 xl:text-[3.6rem] 2xl:text-[4rem] 3xl:text-[4.35rem]">
                  {copy[item.titleLeadKey]}
                  <br />
                  <span className="text-clox-orange">{copy[item.titleAccentKey]}</span>
                </p>
                <p className="mx-auto mb-0 max-w-[800px] text-base font-light leading-7 text-[#e2e8f0] sm:text-[1.25rem] sm:leading-8 xl:max-w-[920px] xl:text-[1.35rem] xl:leading-9 2xl:max-w-[1000px] 2xl:text-[1.45rem] 3xl:max-w-[1100px] 3xl:text-[1.55rem] 3xl:leading-10">
                  {copy[item.bodyKey]}
                </p>
              </div>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4">
          {senderCtaTarget.external ? (
            <a
              href={senderCtaTarget.href}
              className="clox-btn-primary px-7 py-3 text-[0.95rem] sm:px-8 sm:py-3.5 sm:text-[1.05rem] xl:px-10 xl:py-4 xl:text-[1.15rem]"
            >
              {copy.sendFreightCta}
            </a>
          ) : (
            <Link
              href={senderCtaTarget.href}
              className="clox-btn-primary px-7 py-3 text-[0.95rem] sm:px-8 sm:py-3.5 sm:text-[1.05rem] xl:px-10 xl:py-4 xl:text-[1.15rem]"
            >
              {copy.sendFreightCta}
            </Link>
          )}
          <Link
            href={registryPath(locale, 'carrier')}
            className="inline-flex items-center justify-center rounded-full border-2 border-white/80 bg-white/10 px-7 py-3 text-[0.95rem] font-semibold text-white backdrop-blur-sm transition hover:bg-white hover:text-clox-navy sm:px-8 sm:py-3.5 sm:text-[1.05rem] xl:px-10 xl:py-4 xl:text-[1.15rem]"
          >
            {copy.joinCarrierCta}
          </Link>
        </div>
        <a
          href="#comparison"
          className="mt-5 inline-block text-sm font-semibold text-white/80 underline-offset-4 hover:text-clox-orange hover:underline"
        >
          {copy.explore}
        </a>

        <div className="mt-7 flex justify-center gap-2 sm:mt-8 xl:mt-10" aria-label="Hero slides">
          {heroSlides.map((item, index) => (
            <button
              key={item.image}
              type="button"
              aria-label={`Show slide ${index + 1}`}
              aria-current={index === slide}
              className={`h-2.5 w-2.5 rounded-full transition ${
                index === slide ? 'bg-clox-orange' : 'bg-white/40 hover:bg-white/70'
              }`}
              onClick={() => setSlide(index)}
            />
          ))}
        </div>
        </div>
      </div>
    </section>
  );
}
