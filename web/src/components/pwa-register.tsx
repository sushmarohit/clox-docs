'use client';

import { useEffect, useState } from 'react';

function isStagingHost(): boolean {
  if (process.env.NEXT_PUBLIC_NOINDEX === 'true') return true;
  if (typeof window === 'undefined') return false;
  return /^(staging|preview|beta|dev)\./i.test(window.location.hostname);
}

export function PwaRegister() {
  const [updateReady, setUpdateReady] = useState(false);
  const [deferredPrompt, setDeferredPrompt] = useState<{
    prompt: () => Promise<void>;
  } | null>(null);

  useEffect(() => {
    if (typeof window === 'undefined' || !('serviceWorker' in navigator)) return;

    // On staging/preview subdomains, unregister any stale service workers and clear
    // precache entries so QA and client reviewers always see the latest deployed UI.
    if (isStagingHost()) {
      void navigator.serviceWorker
        .getRegistrations()
        .then((regs) => Promise.all(regs.map((r) => r.unregister())))
        .catch(() => {});
      if ('caches' in window) {
        void caches
          .keys()
          .then((keys) =>
            Promise.all(
              keys.filter((k) => k.includes('serwist')).map((k) => caches.delete(k)),
            ),
          )
          .catch(() => {});
      }
      return;
    }

    void navigator.serviceWorker
      .register('/sw.js', { scope: '/', updateViaCache: 'none' })
      .then((registration) => {
        registration.addEventListener('updatefound', () => {
          const worker = registration.installing;
          if (!worker) return;
          worker.addEventListener('statechange', () => {
            if (worker.state === 'installed' && navigator.serviceWorker.controller) {
              setUpdateReady(true);
            }
          });
        });
      })
      .catch(() => {
        /* ignore registration failures in unsupported contexts */
      });

    function onBeforeInstall(event: Event) {
      event.preventDefault();
      setDeferredPrompt(event as unknown as { prompt: () => Promise<void> });
    }

    window.addEventListener('beforeinstallprompt', onBeforeInstall);
    return () => window.removeEventListener('beforeinstallprompt', onBeforeInstall);
  }, []);

  if (!updateReady && !deferredPrompt) return null;

  return (
    <div className="pointer-events-none fixed left-1/2 top-24 z-50 flex -translate-x-1/2 flex-wrap items-center justify-center gap-2">
      {deferredPrompt ? (
        <button
          type="button"
          className="pointer-events-auto rounded-full bg-[#FD5523] px-4 py-2 text-xs font-semibold text-white shadow-xl"
          onClick={async () => {
            await deferredPrompt.prompt();
            setDeferredPrompt(null);
          }}
        >
          Install CLOX
        </button>
      ) : null}
      {updateReady ? (
        <button
          type="button"
          className="pointer-events-auto rounded-full border border-white/25 bg-[#020E28] px-4 py-2 text-xs font-semibold text-white shadow-xl"
          onClick={() => window.location.reload()}
        >
          Update available — reload
        </button>
      ) : null}
    </div>
  );
}
