import { NextResponse, type NextRequest } from 'next/server';
import { defaultLocale, isAppLocale } from '@/locales';
import { getSiteUrl } from '@/lib/env';

const PUBLIC_FILE = /\.[^/]+$/;
const LEGACY_PATHS = new Set([
  '/',
  '/about',
  '/marketplace',
  '/fleet-management',
  '/contact',
  '/registry',
  '/partner/eoi',
  '/investors',
  '/fair-pricing',
  '/privacy',
  '/terms',
  '/faq',
  '/how-it-works',
]);

const HTML_REDIRECTS: Record<string, string> = {
  '/index.html': `/${defaultLocale}`,
  '/about.html': `/${defaultLocale}/about`,
  '/marketplace.html': `/${defaultLocale}/marketplace`,
  '/fleet-management.html': `/${defaultLocale}/fleet-management`,
  '/how-it-works.html': `/${defaultLocale}/how-it-works`,
  '/faq.html': `/${defaultLocale}/faq`,
  '/contact.html': `/${defaultLocale}/contact`,
  '/privacy.html': `/${defaultLocale}/privacy`,
  '/terms.html': `/${defaultLocale}/terms`,
};

const PASSTHROUGH = new Set([
  '/robots.txt',
  '/sitemap.xml',
  '/manifest.webmanifest',
  '/llms.txt',
  '/llms-full.txt',
  '/ai.txt',
  '/humans.txt',
]);

function withLocaleHeader(response: NextResponse, locale: string) {
  response.headers.set('x-clox-locale', locale);
  return response;
}

/**
 * Build a public-facing redirect URL so reverse-proxied requests behind Nginx
 * never redirect browsers to internal bind addresses (e.g. localhost:5175).
 */
function buildPublicRedirectUrl(request: NextRequest, targetPathname: string): URL {
  const forwardedHost = request.headers.get('x-forwarded-host')?.split(',')[0]?.trim();
  const hostHeader = request.headers.get('host')?.split(',')[0]?.trim();
  const rawHost = forwardedHost || hostHeader || '';
  const isInternalHost = !rawHost || /^(localhost|127\.0\.0\.1)(:\d+)?$/i.test(rawHost);

  let origin: string;
  if (isInternalHost && process.env.NODE_ENV === 'production') {
    origin = getSiteUrl();
  } else if (rawHost) {
    const forwardedProto = request.headers.get('x-forwarded-proto')?.split(',')[0]?.trim();
    const proto =
      forwardedProto || (isInternalHost ? 'http' : 'https');
    origin = `${proto}://${rawHost}`;
  } else {
    origin = request.nextUrl.origin;
  }

  const target = new URL(targetPathname, origin);
  target.search = request.nextUrl.search;
  return target;
}

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (pathname in HTML_REDIRECTS) {
    return withLocaleHeader(
      NextResponse.redirect(buildPublicRedirectUrl(request, HTML_REDIRECTS[pathname]), 308),
      defaultLocale,
    );
  }

  if (
    pathname.startsWith('/api') ||
    pathname.startsWith('/_next') ||
    pathname.startsWith('/sw.js') ||
    pathname.startsWith('/offline') ||
    pathname.startsWith('/.well-known') ||
    PASSTHROUGH.has(pathname) ||
    PUBLIC_FILE.test(pathname)
  ) {
    return NextResponse.next();
  }

  const segments = pathname.split('/').filter(Boolean);
  const maybeLocale = segments[0];

  if (isAppLocale(maybeLocale)) {
    return withLocaleHeader(NextResponse.next(), maybeLocale);
  }

  // Legacy Russian routes → Hindi (308 so Back skips the intermediate URL)
  if (maybeLocale === 'ru') {
    const rest = segments.slice(1).join('/');
    const targetPath = rest ? `/hi/${rest}` : '/hi';
    return withLocaleHeader(
      NextResponse.redirect(buildPublicRedirectUrl(request, targetPath), 308),
      'hi',
    );
  }

  // Locale-less canonical paths (/privacy, /terms, …) → /{locale}/…
  // 308 Permanent Redirect: browsers skip the bare path when going Back,
  // avoiding the /privacy ↔ /en/privacy loop from temporary (307) redirects.
  if (LEGACY_PATHS.has(pathname) || pathname === '') {
    const targetPath =
      pathname === '/' ? `/${defaultLocale}` : `/${defaultLocale}${pathname}`;
    return withLocaleHeader(
      NextResponse.redirect(buildPublicRedirectUrl(request, targetPath), 308),
      defaultLocale,
    );
  }

  return withLocaleHeader(
    NextResponse.redirect(buildPublicRedirectUrl(request, `/${defaultLocale}`), 307),
    defaultLocale,
  );
}

export const config = {
  matcher: ['/((?!_next/static|_next/image).*)'],
};
