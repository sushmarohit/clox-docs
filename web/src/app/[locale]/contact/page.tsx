import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { isAppLocale, type AppLocale } from '@/locales';
import { CloxTemplatePage } from '@/components/site/clox-template-page';
import { renderSiteTemplate } from '@/components/site/load-template';

export const metadata: Metadata = {
  title: 'Contact Us — CLOX | Australia’s Digital Full-Load Freight Marketplace',
  description:
    'Contact the CLOX team by phone, email, or enquiry form. Tell us about your load, fleet, or warehouse and we will respond within one business day.',
};

export default async function ContactPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  if (!isAppLocale(raw)) notFound();
  const locale = raw as AppLocale;
  const html = renderSiteTemplate('contact', locale);

  return <CloxTemplatePage html={html} locale={locale} pageKey="contact" />;
}
