'use client';

import { useEffect, useState } from 'react';
import { SITE_CONTACT } from './site-config';

export function FloatingSiteActions({ callLabel = 'Call Us' }: { callLabel?: string }) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 360);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  if (!visible) return null;

  return (
    <a
      href={SITE_CONTACT.phoneHref}
      aria-label={`${callLabel} ${SITE_CONTACT.phoneDisplay}`}
      className="fixed bottom-5 left-5 z-40 inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#020E28]/95 px-4 py-2.5 text-sm font-semibold text-white shadow-xl backdrop-blur-sm transition hover:-translate-y-0.5 hover:border-[#FD5523] hover:bg-[#FD5523]"
    >
      <svg
        className="h-4 w-4 text-[#FD5523]"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.2"
      >
        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
      </svg>
      <span className="hidden sm:inline">{callLabel}</span>
    </a>
  );
}
