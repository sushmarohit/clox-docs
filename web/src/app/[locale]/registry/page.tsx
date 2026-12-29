import { permanentRedirect } from 'next/navigation';
import { getAppPortalUrl } from '@/lib/env';

/**
 * Legacy pre-launch Early Access Registry route.
 * Permanently redirects (308) to the live CLOX Operations Portal so existing
 * QR codes and shared links continue working seamlessly after launch.
 */
export default function LegacyRegistryRedirectPage() {
  permanentRedirect(getAppPortalUrl());
}
