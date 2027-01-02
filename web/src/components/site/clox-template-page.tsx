'use client';

import { useEffect, useRef } from 'react';
import type { AppLocale } from '@/locales';

const STYLESHEETS = [
  '/clox-ui/css/bootstrap.min.css',
  '/clox-ui/css/all.min.css',
  '/clox-ui/css/swiper-bundle.min.css',
  '/clox-ui/css/style.css',
] as const;

const SCRIPTS = [
  '/clox-ui/js/jquery-3.7.1.min.js',
  '/clox-ui/js/bootstrap.bundle.min.js',
  '/clox-ui/js/swiper-bundle.min.js',
  '/clox-ui/js/lenis.min.js',
  '/clox-ui/js/jarallax.min.js',
  '/clox-ui/js/gsap.min.js',
  '/clox-ui/js/ScrollTrigger.min.js',
  '/clox-ui/js/SplitText.js',
  '/clox-ui/js/fancybox.umd.js',
  '/clox-ui/js/isotope.pkgd.min.js',
  '/clox-ui/js/purecounter.js',
  '/clox-ui/js/jquery.marquee.min.js',
  '/clox-ui/js/jquery.nice-select.min.js',
  '/clox-ui/js/jquery.timepicker.min.js',
  '/clox-ui/js/bootstrap-datepicker.js',
  '/clox-ui/js/custom.js',
] as const;

function loadScriptOnce(src: string): Promise<void> {
  return new Promise((resolve) => {
    const existing = document.querySelector<HTMLScriptElement>(`script[data-clox-ui="${src}"]`);
    if (existing && src !== '/clox-ui/js/custom.js') {
      if (existing.dataset.loaded === '1') {
        resolve();
        return;
      }
      existing.addEventListener('load', () => resolve(), { once: true });
      existing.addEventListener('error', () => resolve(), { once: true });
      return;
    }
    // Always re-run custom.js on route mount so Swipers, GSAP, marquee, and tabs initialize on the new DOM
    if (existing && src === '/clox-ui/js/custom.js') {
      existing.remove();
    }
    const script = document.createElement('script');
    script.src = src;
    script.async = false;
    script.dataset.cloxUi = src;
    script.onload = () => {
      script.dataset.loaded = '1';
      resolve();
    };
    script.onerror = () => resolve();
    document.body.appendChild(script);
  });
}

type CloxTemplatePageProps = {
  html: string;
  locale: AppLocale;
  pageKey: string;
};

export function CloxTemplatePage({ html, locale, pageKey }: CloxTemplatePageProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let cancelled = false;

    async function boot() {
      for (const src of SCRIPTS) {
        if (cancelled) return;
        await loadScriptOnce(src);
      }
      // Dispatch load event so any window.onload handlers in custom.js fire on client navigations
      if (!cancelled) {
        window.dispatchEvent(new Event('load'));
      }
    }

    void boot();

    // Wire real backend submission for #ajax-contact (home) and #cloxEnquiryForm (contact)
    const root = containerRef.current;
    const handleFormSubmit = async (e: Event) => {
      const form = e.target as HTMLFormElement | null;
      if (!form) return;
      if (form.id !== 'ajax-contact' && form.id !== 'cloxEnquiryForm') return;

      e.preventDefault();
      e.stopPropagation();

      const fd = new FormData(form);
      const getVal = (...keys: string[]) => {
        for (const k of keys) {
          const v = fd.get(k);
          if (typeof v === 'string' && v.trim()) return v.trim();
        }
        return '';
      };

      const fullName = getVal('name', 'fullName', 'full_name', 'first_name') || 'Website Visitor';
      const email = getVal('email', 'work_email');
      const phone = getVal('phone', 'tel', 'mobile') || '+61 452 373 335';
      const companyName = getVal('company', 'companyName', 'organization') || fullName;
      const originCity = getVal('origin', 'pickup', 'from', 'suburb') || undefined;
      const destinationCity = getVal('destination', 'delivery', 'to') || undefined;
      const rawRole = getVal('role', 'enquiryType', 'service', 'subject').toLowerCase();
      const enquiryType = rawRole.includes('carrier')
        ? 'carrier'
        : rawRole.includes('fleet')
          ? 'fleet'
          : rawRole.includes('general')
            ? 'general'
            : 'sender';
      const freightType = getVal('ftype', 'freightType');
      const routeOrWeight = getVal('weight', 'wight', 'route');
      const baseMsg = getVal('message', 'details', 'notes', 'enquiry', 'comments');
      const structuredParts = [
        freightType ? `Freight Type: ${freightType}` : '',
        routeOrWeight ? `Route / Weight: ${routeOrWeight}` : '',
        baseMsg,
      ].filter(Boolean);
      const message =
        structuredParts.join(' | ') ||
        `Website enquiry from ${fullName} (${email})`;

      const statusEl =
        form.querySelector<HTMLElement>('#form-messages') ||
        document.getElementById('form-messages') ||
        document.getElementById('enquirySuccess');

      const submitBtn = form.querySelector<HTMLButtonElement>('button[type="submit"]');
      const origBtnText = submitBtn?.innerHTML;
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = 'Sending...';
      }

      try {
        const res = await fetch('/api/leads/contact', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            fullName,
            companyName,
            email,
            phone,
            enquiryType,
            originCity,
            destinationCity,
            message,
            locale,
          }),
        });
        const data = (await res.json().catch(() => ({}))) as { detail?: string; message?: string };
        if (res.ok) {
          form.reset();
          if (statusEl) {
            statusEl.classList.remove('d-none');
            statusEl.innerHTML =
              '<div class="alert alert-success mt-3 mb-0">Thank you — your enquiry has been received. Our CLOX team will respond within one business day.</div>';
          }
        } else if (statusEl) {
          statusEl.classList.remove('d-none');
          statusEl.innerHTML = `<div class="alert alert-danger mt-3 mb-0">${
            data.detail || data.message || 'Please check your details (valid email & Australian phone) and try again.'
          }</div>`;
        }
      } catch {
        if (statusEl) {
          statusEl.classList.remove('d-none');
          statusEl.innerHTML =
            '<div class="alert alert-danger mt-3 mb-0">Network error while submitting. Please try again or call +61 452 373 335.</div>';
        }
      } finally {
        if (submitBtn && origBtnText) {
          submitBtn.disabled = false;
          submitBtn.innerHTML = origBtnText;
        }
      }
    };

    root?.addEventListener('submit', handleFormSubmit, true);

    return () => {
      cancelled = true;
      root?.removeEventListener('submit', handleFormSubmit, true);
    };
  }, [locale, pageKey]);

  return (
    <>
      {STYLESHEETS.map((href) => (
        <link key={href} rel="stylesheet" href={href} />
      ))}
      <div
        ref={containerRef}
        className="clox-template-root"
        dangerouslySetInnerHTML={{ __html: html }}
      />
    </>
  );
}
