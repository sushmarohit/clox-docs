import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { PageHero, SiteShell } from '@/components/site/site-shell';
import { getPortalLoginUrl } from '@/components/site/site-config';
import { getDictionary, isAppLocale, type AppLocale } from '@/locales';
import { buildJsonLd, buildPageMetadata } from '@/lib/seo';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isAppLocale(locale)) return {};
  return buildPageMetadata(locale, 'fairPricing');
}

/**
 * IT §7.3 — public pricing principles only.
 * Exact engine floors stay private; Commercial “typical range” bands TBD.
 */
export default async function FairPricingPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  if (!isAppLocale(raw)) notFound();
  const locale = raw as AppLocale;
  const prefix = `/${locale}`;
  const t = getDictionary(locale);
  const page = t.fairPricingPage;
  const jsonLd = buildJsonLd(locale, 'fairPricing');
  const portalUrl = getPortalLoginUrl();

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <SiteShell locale={locale}>
        <PageHero
          eyebrow="Transparent Freight Pricing"
          title={page.title}
          subtitle={page.intro}
          imageSrc="/site/hero-marketplace.webp"
          locale={locale}
          breadcrumb={page.title}
          ctaLabel="Book a Load"
          ctaHref={`${prefix}/contact#enquiry-form`}
        />

        <section className="bg-white py-16 lg:py-24">
          <div className="mx-auto max-w-4xl px-5 sm:px-6">
            <div className="grid gap-6 sm:grid-cols-2">
              {page.principles.map((item, idx) => (
                <div
                  key={item.title}
                  className="rounded-2xl border border-slate-200 bg-[#F8FAFC] p-6"
                >
                  <span className="font-display text-xs font-extrabold text-[#FD5523]">
                    0{idx + 1}
                  </span>
                  <h2 className="mt-2 font-display text-lg font-bold text-[#020E28]">
                    {item.title}
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{item.body}</p>
                </div>
              ))}
            </div>

            <div className="mt-10 rounded-2xl border border-slate-200 bg-[#ECF0F1]/70 p-6 text-sm leading-relaxed text-slate-700">
              {page.commercialNote}
            </div>

            <div className="mt-10 flex flex-wrap gap-3">
              <a
                href={portalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-lg bg-[#FD5523] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#e24717]"
              >
                Open Operations Portal
              </a>
              <Link
                href={`${prefix}/faq`}
                className="rounded-lg border border-slate-300 px-6 py-3 text-sm font-semibold text-[#020E28] transition hover:border-[#FD5523] hover:text-[#FD5523]"
              >
                {page.ctaFaq}
              </Link>
            </div>
          </div>
        </section>
      </SiteShell>
    </>
  );
}
