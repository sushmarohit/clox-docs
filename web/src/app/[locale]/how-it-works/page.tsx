import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getHomeCopy } from '@/components/home/copy';
import { PageHero, SiteShell } from '@/components/site/site-shell';
import { getPortalLoginUrl, JOURNEY_STEPS } from '@/components/site/site-config';
import { getDictionary, isAppLocale, type AppLocale } from '@/locales';
import { buildHowToJsonLd, buildJsonLd, buildPageMetadata } from '@/lib/seo';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isAppLocale(locale)) return {};
  return buildPageMetadata(locale, 'howItWorks');
}

export default async function HowItWorksPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  if (!isAppLocale(raw)) notFound();
  const locale = raw as AppLocale;
  const prefix = `/${locale}`;
  const t = getDictionary(locale);
  const copy = getHomeCopy(locale);
  const portalUrl = getPortalLoginUrl();
  const jsonLd = buildJsonLd(locale, 'howItWorks');
  const howToLd = buildHowToJsonLd(locale, {
    name: copy.journeyTitle,
    description: t.howItWorksPage.intro,
    steps: copy.steps.map(([name, subtitle, text]) => ({
      name: `${name} — ${subtitle}`,
      text,
    })),
  });

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(howToLd) }}
      />
      <SiteShell locale={locale}>
        <PageHero
          eyebrow="Four-Step Digital Workflow"
          title={t.howItWorksPage.title}
          subtitle={t.howItWorksPage.intro}
          imageSrc="/site/hero-slide-3.webp"
          locale={locale}
          breadcrumb={t.howItWorksPage.title}
          ctaLabel="Book a Load"
          ctaHref={`${prefix}/contact#enquiry-form`}
        />

        <section className="bg-white py-16 lg:py-24">
          <div className="mx-auto max-w-[1280px] px-5 sm:px-6">
            <div className="mx-auto max-w-2xl text-center">
              <p className="font-display text-xs font-bold uppercase tracking-[0.2em] text-[#FD5523]">
                The Simple Four-Step Process
              </p>
              <h2 className="mt-2 font-display text-3xl font-extrabold text-[#020E28] sm:text-4xl">
                {copy.journeyTitle}
              </h2>
              <p className="mt-3 text-slate-600">{copy.journeySub}</p>
            </div>

            <div className="mt-12 grid gap-8 md:grid-cols-2">
              {copy.steps.map(([name, subtitle, text], index) => {
                const img = JOURNEY_STEPS[index]?.image ?? '/landing/journey-enter-details.webp';
                return (
                  <div
                    key={name}
                    id={`step-${index + 1}`}
                    className="overflow-hidden rounded-2xl border border-slate-200 bg-[#F8FAFC] shadow-sm"
                  >
                    <div className="relative aspect-[16/9] w-full bg-slate-200">
                      <Image
                        src={img}
                        alt={name}
                        fill
                        sizes="(max-width: 768px) 100vw, 48vw"
                        className="object-cover"
                      />
                      <span className="absolute left-4 top-4 rounded-md bg-[#020E28]/90 px-3 py-1 font-display text-xs font-bold text-[#FD5523]">
                        STEP 0{index + 1}
                      </span>
                    </div>
                    <div className="p-6">
                      <h3 className="font-display text-xl font-extrabold text-[#020E28]">
                        {name}
                      </h3>
                      <p className="mt-1 text-xs font-semibold uppercase tracking-wide text-[#FD5523]">
                        {subtitle}
                      </p>
                      <p className="mt-3 text-sm leading-relaxed text-slate-600">{text}</p>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="mt-14 flex flex-wrap items-center justify-between gap-6 rounded-2xl bg-[#020E28] p-8 text-white">
              <div>
                <h2 className="font-display text-2xl font-extrabold">
                  Ready to move full-load freight across Australia?
                </h2>
                <p className="mt-1 text-sm text-slate-300">
                  Post a load via the portal or speak with our team to onboard your fleet.
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                <a
                  href={portalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-lg bg-[#FD5523] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#e24717]"
                >
                  Open Operations Portal
                </a>
                <Link
                  href={`${prefix}/registry`}
                  className="rounded-lg border border-white/25 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
                >
                  {t.howItWorksPage.ctaRegistry}
                </Link>
              </div>
            </div>
          </div>
        </section>
      </SiteShell>
    </>
  );
}
