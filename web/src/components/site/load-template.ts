import fs from 'node:fs';
import path from 'node:path';
import type { AppLocale } from '@/locales';
import { getAppPortalUrl } from '@/lib/env';

export type TemplatePageKey =
  | 'home'
  | 'about'
  | 'marketplace'
  | 'fleet-management'
  | 'how-it-works'
  | 'faq'
  | 'contact'
  | 'privacy'
  | 'terms';

const PAGE_SUBPATHS: Record<TemplatePageKey, string> = {
  home: '',
  about: '/about',
  marketplace: '/marketplace',
  'fleet-management': '/fleet-management',
  'how-it-works': '/how-it-works',
  faq: '/faq',
  contact: '/contact',
  privacy: '/privacy',
  terms: '/terms',
};

const LOCALE_BADGE: Record<AppLocale, string> = {
  en: 'Australia (EN)',
  hi: 'हिन्दी (HI)',
  pa: 'ਪੰਜਾਬੀ (PA)',
};

const templateCache = new Map<TemplatePageKey, string>();

function readRawTemplate(pageKey: TemplatePageKey): string {
  const cached = templateCache.get(pageKey);
  if (cached) return cached;
  const filePath = path.join(
    process.cwd(),
    'src',
    'components',
    'site',
    'templates',
    `${pageKey}.html`,
  );
  const content = fs.readFileSync(filePath, 'utf8');
  templateCache.set(pageKey, content);
  return content;
}

export function renderSiteTemplate(pageKey: TemplatePageKey, locale: AppLocale): string {
  const raw = readRawTemplate(pageKey);
  const prefix = `/${locale}`;
  const subPath = PAGE_SUBPATHS[pageKey];
  const portalUrl = getAppPortalUrl();

  let html = raw
    .replaceAll('{{PREFIX}}', prefix)
    .replaceAll('{{PORTAL_URL}}', portalUrl)
    .replaceAll('{{LANG_EN}}', `/en${subPath}`)
    .replaceAll('{{LANG_HI}}', `/hi${subPath}`)
    .replaceAll('{{LANG_PA}}', `/pa${subPath}`);

  if (locale !== 'en') {
    html = html.replace(/Australia \(EN\)/g, LOCALE_BADGE[locale]);
  }

  return html;
}
