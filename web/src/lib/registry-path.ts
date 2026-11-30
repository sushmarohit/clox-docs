import type { AppLocale } from '@/locales';

export type RegistryRole = 'sender' | 'carrier';

export function registryPath(locale: AppLocale | string, role?: RegistryRole) {
  const base = `/${locale}/registry`;
  return role ? `${base}?role=${role}` : base;
}

/**
 * When NEXT_PUBLIC_PORTAL_URL is set, route senders directly to the public guest
 * job composer (`/post-job`). Otherwise fall back to the pre-launch registry.
 */
export function senderPostJobHref(locale: AppLocale | string): { href: string; external: boolean } {
  const portalUrl = process.env.NEXT_PUBLIC_PORTAL_URL?.trim().replace(/\/+$/, '');
  if (portalUrl) {
    return { href: `${portalUrl}/post-job`, external: true };
  }
  return { href: registryPath(locale, 'sender'), external: false };
}
