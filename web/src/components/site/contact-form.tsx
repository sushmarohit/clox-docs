'use client';

import { useState, type FormEvent } from 'react';
import type { AppLocale } from '@/locales';

type ContactFormProps = {
  locale: AppLocale;
  compact?: boolean;
};

type FormState = {
  fullName: string;
  companyName: string;
  email: string;
  phone: string;
  abn: string;
  enquiryType: 'sender' | 'carrier' | 'fleet' | 'general';
  originCity: string;
  destinationCity: string;
  message: string;
  honeypot: string;
};

const INITIAL: FormState = {
  fullName: '',
  companyName: '',
  email: '',
  phone: '',
  abn: '',
  enquiryType: 'sender',
  originCity: '',
  destinationCity: '',
  message: '',
  honeypot: '',
};

export function ContactEnquiryForm({ locale, compact = false }: ContactFormProps) {
  const [form, setForm] = useState<FormState>(INITIAL);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [submittedId, setSubmittedId] = useState<string | null>(null);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError(null);
    setSubmitting(true);

    try {
      const res = await fetch('/api/leads/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...form,
          originCity: form.originCity || undefined,
          destinationCity: form.destinationCity || undefined,
          abn: form.abn || undefined,
          locale,
        }),
      });

      const data = (await res.json().catch(() => ({}))) as {
        id?: string;
        detail?: string;
        message?: string;
      };

      if (!res.ok) {
        setError(data.detail || data.message || 'Could not submit your enquiry. Please check your details and try again.');
        return;
      }

      setSubmittedId(data.id || 'RECEIVED');
      setForm(INITIAL);
    } catch {
      setError('Network error while sending your enquiry. Please try again or call +61 452 373 335.');
    } finally {
      setSubmitting(false);
    }
  }

  if (submittedId) {
    return (
      <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-6 text-emerald-950 sm:p-8">
        <div className="flex items-center gap-3">
          <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-emerald-600 text-white">
            <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <path d="M20 6 9 17l-5-5" />
            </svg>
          </span>
          <div>
            <h3 className="font-display text-xl font-bold">Enquiry received</h3>
            <p className="text-sm text-emerald-800">
              Thank you — our CLOX team will respond within one business day.
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={() => setSubmittedId(null)}
          className="mt-5 rounded-lg border border-emerald-700/30 bg-white px-4 py-2 text-sm font-semibold text-emerald-900 transition hover:bg-emerald-100"
        >
          Send another enquiry
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4" noValidate>
      {/* Honeypot */}
      <input
        type="text"
        name="website"
        tabIndex={-1}
        autoComplete="off"
        value={form.honeypot}
        onChange={(e) => setForm({ ...form, honeypot: e.target.value })}
        className="hidden"
        aria-hidden="true"
      />

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-slate-600">
            Full Name *
          </label>
          <input
            type="text"
            required
            value={form.fullName}
            onChange={(e) => setForm({ ...form, fullName: e.target.value })}
            placeholder="Alex Morgan"
            className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 outline-none transition focus:border-[#FD5523] focus:ring-2 focus:ring-[#FD5523]/20"
          />
        </div>
        <div>
          <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-slate-600">
            Company / Fleet Name *
          </label>
          <input
            type="text"
            required
            value={form.companyName}
            onChange={(e) => setForm({ ...form, companyName: e.target.value })}
            placeholder="Southern Cross Logistics Pty Ltd"
            className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 outline-none transition focus:border-[#FD5523] focus:ring-2 focus:ring-[#FD5523]/20"
          />
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-slate-600">
            Work Email *
          </label>
          <input
            type="email"
            required
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            placeholder="ops@company.com.au"
            className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 outline-none transition focus:border-[#FD5523] focus:ring-2 focus:ring-[#FD5523]/20"
          />
        </div>
        <div>
          <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-slate-600">
            Phone (AU) *
          </label>
          <input
            type="tel"
            required
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
            placeholder="+61 4xx xxx xxx"
            className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 outline-none transition focus:border-[#FD5523] focus:ring-2 focus:ring-[#FD5523]/20"
          />
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-slate-600">
            I am enquiring as *
          </label>
          <select
            value={form.enquiryType}
            onChange={(e) =>
              setForm({
                ...form,
                enquiryType: e.target.value as FormState['enquiryType'],
              })
            }
            className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 outline-none transition focus:border-[#FD5523] focus:ring-2 focus:ring-[#FD5523]/20"
          >
            <option value="sender">Corporate Sender / Book a Load</option>
            <option value="carrier">Transport Carrier / Operator</option>
            <option value="fleet">Fleet Management Platform</option>
            <option value="general">General / Partnership Enquiry</option>
          </select>
        </div>
        <div>
          <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-slate-600">
            ABN (optional)
          </label>
          <input
            type="text"
            value={form.abn}
            onChange={(e) => setForm({ ...form, abn: e.target.value })}
            placeholder="48 626 269 387"
            className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 outline-none transition focus:border-[#FD5523] focus:ring-2 focus:ring-[#FD5523]/20"
          />
        </div>
      </div>

      {!compact ? (
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-slate-600">
              Pickup Suburb / City
            </label>
            <input
              type="text"
              value={form.originCity}
              onChange={(e) => setForm({ ...form, originCity: e.target.value })}
              placeholder="Melbourne, VIC"
              className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 outline-none transition focus:border-[#FD5523] focus:ring-2 focus:ring-[#FD5523]/20"
            />
          </div>
          <div>
            <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-slate-600">
              Delivery Suburb / City
            </label>
            <input
              type="text"
              value={form.destinationCity}
              onChange={(e) => setForm({ ...form, destinationCity: e.target.value })}
              placeholder="Geelong, VIC / Sydney, NSW"
              className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 outline-none transition focus:border-[#FD5523] focus:ring-2 focus:ring-[#FD5523]/20"
            />
          </div>
        </div>
      ) : null}

      <div>
        <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-slate-600">
          Load or Enquiry Details *
        </label>
        <textarea
          rows={compact ? 3 : 4}
          required
          value={form.message}
          onChange={(e) => setForm({ ...form, message: e.target.value })}
          placeholder="Tell us about your vehicle class, freight type, fleet size, or questions..."
          className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 outline-none transition focus:border-[#FD5523] focus:ring-2 focus:ring-[#FD5523]/20"
        />
      </div>

      {error ? (
        <div role="alert" className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          {error}
        </div>
      ) : null}

      <button
        type="submit"
        disabled={submitting}
        className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#FD5523] px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-[#FD5523]/25 transition hover:bg-[#e24717] disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
      >
        {submitting ? 'Sending enquiry...' : 'Submit Enquiry'}
      </button>
    </form>
  );
}
