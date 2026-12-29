import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { isAppLocale, type AppLocale } from '@/locales';
import { CloxTemplatePage } from '@/components/site/clox-template-page';
import { renderSiteTemplate } from '@/components/site/load-template';

export const metadata: Metadata = {
  title: 'About Us — CLOX | Modernising Australian Logistics',
  description:
    'Meet the team behind CLOX, an Australian freight platform built to modernise full-truckload logistics with transparent bidding, vetted carriers, and Protected Upfront Payments.',
};

export default async function AboutPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  if (!isAppLocale(raw)) notFound();
  const locale = raw as AppLocale;
  const html = renderSiteTemplate('about', locale);

  return <CloxTemplatePage html={html} locale={locale} pageKey="about" />;
}
