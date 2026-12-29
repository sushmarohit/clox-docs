import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getHomeCopy } from '@/components/home/copy';
import { SiteShell } from '@/components/site/site-shell';
import { LandingPage } from '@/components/site/landing-page';
import { getPortalLoginUrl } from '@/components/site/site-config';
import { isAppLocale, type AppLocale } from '@/locales';
import { buildFaqJsonLd, buildJsonLd, buildPageMetadata } from '@/lib/seo';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isAppLocale(locale)) return {};
  return buildPageMetadata(locale, 'home');
}

export default async function Page({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  if (!isAppLocale(raw)) notFound();
  const locale = raw as AppLocale;
  const copy = getHomeCopy(locale);
  const jsonLd = buildJsonLd(locale, 'home');
  const faqLd = buildFaqJsonLd(locale, copy.faq);
  const portalUrl = getPortalLoginUrl();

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
        <LandingPage locale={locale} portalUrl={portalUrl} />
      </SiteShell>
    </>
  );
}
