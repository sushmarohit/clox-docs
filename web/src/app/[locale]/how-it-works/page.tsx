import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getHomeCopy } from '@/components/home/copy';
import { CloxTemplatePage } from '@/components/site/clox-template-page';
import { renderSiteTemplate } from '@/components/site/load-template';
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
  const t = getDictionary(locale);
  const copy = getHomeCopy(locale);
  const jsonLd = buildJsonLd(locale, 'howItWorks');
  const howToLd = buildHowToJsonLd(locale, {
    name: copy.journeyTitle,
    description: t.howItWorksPage.intro,
    steps: copy.steps.map(([name, subtitle, text]) => ({
      name: `${name} — ${subtitle}`,
      text,
    })),
  });
  const html = renderSiteTemplate('how-it-works', locale);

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
      <CloxTemplatePage html={html} locale={locale} pageKey="how-it-works" />
    </>
  );
}
