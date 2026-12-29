import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getHomeCopy } from '@/components/home/copy';
import { CloxTemplatePage } from '@/components/site/clox-template-page';
import { renderSiteTemplate } from '@/components/site/load-template';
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
  const html = renderSiteTemplate('home', locale);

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
      <CloxTemplatePage html={html} locale={locale} pageKey="home" />
    </>
  );
}
