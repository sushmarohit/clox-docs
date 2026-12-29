import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getHomeCopy } from '@/components/home/copy';
import { PageHero, SiteShell } from '@/components/site/site-shell';
import { FAQ_ITEMS, SITE_CONTACT } from '@/components/site/site-config';
import { getDictionary, isAppLocale, type AppLocale } from '@/locales';
import { buildFaqJsonLd, buildJsonLd, buildPageMetadata } from '@/lib/seo';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isAppLocale(locale)) return {};
  return buildPageMetadata(locale, 'faq');
}

export default async function FaqPage({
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
  const jsonLd = buildJsonLd(locale, 'faq');
  const faqLd = buildFaqJsonLd(locale, copy.faq);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }}
      />
      <SiteShell locale={locale}>
        <PageHero
          eyebrow="Help & Support"
          title={t.faqPage.title}
          subtitle={t.faqPage.intro}
          imageSrc="/site/hero-faq.webp"
          locale={locale}
          breadcrumb="FAQ"
          ctaLabel="Contact Us"
          ctaHref={`${prefix}/contact#enquiry-form`}
        />

        <section className="bg-white py-16 lg:py-24">
          <div className="mx-auto max-w-4xl px-5 sm:px-6">
            <div className="space-y-4">
              {FAQ_ITEMS.map((item, idx) => (
                <details
                  key={item.question}
                  open={idx === 0}
                  className="group overflow-hidden rounded-2xl border border-slate-200 bg-[#F8FAFC] open:bg-white open:shadow-sm"
                >
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-6 py-5 font-display text-base font-bold text-[#020E28] sm:text-lg">
                    <span className="flex items-center gap-3">
                      <span className="text-xs font-extrabold text-[#FD5523]">
                        0{idx + 1}
                      </span>
                      <span>{item.question}</span>
                    </span>
                    <span className="shrink-0 text-xl font-bold text-[#FD5523] transition group-open:rotate-45">
                      +
                    </span>
                  </summary>
                  <div className="border-t border-slate-100 px-6 pb-6 pt-4 text-sm leading-relaxed text-slate-600">
                    {item.answer}
                  </div>
                </details>
              ))}
            </div>

            <div className="mt-14 flex flex-col items-start justify-between gap-6 rounded-2xl bg-[#020E28] p-8 text-white sm:flex-row sm:items-center">
              <div>
                <h2 className="font-display text-2xl font-extrabold">
                  Still have a question?
                </h2>
                <p className="mt-1 text-sm text-slate-300">
                  Contact us on {SITE_CONTACT.phoneDisplay} or send an enquiry — we are happy
                  to help.
                </p>
              </div>
              <Link
                href={`${prefix}/contact#enquiry-form`}
                className="shrink-0 rounded-lg bg-[#FD5523] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#e24717]"
              >
                Contact Us
              </Link>
            </div>
          </div>
        </section>
      </SiteShell>
    </>
  );
}
