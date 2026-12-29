import type { AppLocale } from '@/locales';
import { enSiteCopy } from './en';
import { hiSiteCopy } from './hi';
import { paSiteCopy } from './pa';
import type { SiteCopy } from './types';

export type { SiteCopy };

const siteCopyByLocale: Record<AppLocale, SiteCopy> = {
  en: enSiteCopy,
  hi: hiSiteCopy,
  pa: paSiteCopy,
};

export function getSiteCopy(locale: AppLocale): SiteCopy {
  return siteCopyByLocale[locale] ?? enSiteCopy;
}
