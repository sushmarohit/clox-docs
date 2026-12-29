import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { isAppLocale, type AppLocale } from '@/locales';
import { CloxTemplatePage } from '@/components/site/clox-template-page';
import { renderSiteTemplate } from '@/components/site/load-template';

export const metadata: Metadata = {
  title: 'CLOX Fleet Management | Vehicle, Driver & Fleet Analytics',
  description:
    'Manage your transport fleet with CLOX. Track vehicles, driver licences, availability, utilisation, and performance through one centralised platform.',
};

export default async function FleetManagementPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  if (!isAppLocale(raw)) notFound();
  const locale = raw as AppLocale;
  const html = renderSiteTemplate('fleet-management', locale);

  return <CloxTemplatePage html={html} locale={locale} pageKey="fleet-management" />;
}
