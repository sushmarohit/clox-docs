import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { isAppLocale, type AppLocale } from '@/locales';
import { CloxTemplatePage } from '@/components/site/clox-template-page';
import { renderSiteTemplate } from '@/components/site/load-template';

export const metadata: Metadata = {
  title: 'Marketplace — CLOX Services | Book Direct. Compare Bids. Track Every Load.',
  description:
    'The CLOX Marketplace connects corporate senders with vetted heavy-vehicle operators across Australia. Book direct, compare carrier bids, and track every load.',
};

export default async function MarketplacePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  if (!isAppLocale(raw)) notFound();
  const locale = raw as AppLocale;
  const html = renderSiteTemplate('marketplace', locale);

  return <CloxTemplatePage html={html} locale={locale} pageKey="marketplace" />;
}
