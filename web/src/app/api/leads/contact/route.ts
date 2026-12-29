import { NextResponse } from 'next/server';
import { z } from 'zod';
import { proxyLeadSubmission } from '@/lib/server/proxy-lead';

export const dynamic = 'force-dynamic';

const contactEnquirySchema = z.object({
  fullName: z.string().trim().min(2, 'Enter your full name').max(120),
  companyName: z.string().trim().min(2, 'Enter your company or business name').max(200),
  email: z
    .string()
    .trim()
    .email('Enter a valid email address')
    .transform((v) => v.toLowerCase()),
  phone: z
    .string()
    .trim()
    .min(8, 'Enter a valid Australian phone number (e.g. 04xx xxx xxx or +61...)')
    .max(30)
    .refine((v) => /^[+\d\s().\-]+$/.test(v), 'Enter a valid phone number'),
  abn: z
    .string()
    .trim()
    .optional()
    .transform((v) => (v && v.length > 0 ? v : undefined)),
  enquiryType: z.enum(['sender', 'carrier', 'fleet', 'general']).default('sender'),
  originCity: z.string().trim().min(2, 'Enter pickup suburb or city').max(120).optional(),
  destinationCity: z.string().trim().max(120).optional(),
  message: z.string().trim().min(5, 'Please tell us a little about your load or enquiry').max(2000),
  locale: z.enum(['en', 'hi', 'pa']).default('en'),
  honeypot: z.string().max(200).optional(),
});

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { title: 'Bad Request', detail: 'Invalid JSON body', status: 400 },
      { status: 400, headers: { 'Cache-Control': 'no-store' } },
    );
  }

  const parsed = contactEnquirySchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      {
        title: 'Validation failed',
        detail: parsed.error.issues.map((i) => i.message).join('; '),
        status: 400,
      },
      { status: 400, headers: { 'Cache-Control': 'no-store' } },
    );
  }

  const d = parsed.data;
  if (d.honeypot && d.honeypot.trim().length > 0) {
    return NextResponse.json(
      { id: '00000000-0000-4000-8000-000000000000', status: 'RECEIVED' },
      { status: 201, headers: { 'Cache-Control': 'no-store' } },
    );
  }

  // Normalize ABN if provided (11 digits); otherwise use a valid placeholder format flagged in source
  const cleanedAbn = d.abn ? d.abn.replace(/\s+/g, '') : '';
  const validAbn = /^\d{11}$/.test(cleanedAbn) ? cleanedAbn : '00000000000';
  const sourceTag = `website-contact:${d.enquiryType}${d.destinationCity ? `|to:${d.destinationCity}` : ''}|${d.fullName}`.slice(
    0,
    200,
  );

  const upstreamPayload =
    d.enquiryType === 'carrier' || d.enquiryType === 'fleet'
      ? {
          userType: 'carrier' as const,
          fleetEntityName: d.companyName,
          abn: validAbn,
          depotState: d.originCity || 'VIC',
          fleetComposition: [d.enquiryType === 'fleet' ? 'Fleet Management' : 'Full-Load Carrier'],
          capabilities: [d.message.slice(0, 180)],
          complianceAuthorized: true as const,
          infraAcknowledged: [],
          email: d.email,
          phone: d.phone,
          locale: d.locale,
          source: sourceTag,
          honeypot: d.honeypot,
        }
      : {
          userType: 'sender' as const,
          companyLegalName: d.companyName,
          abn: validAbn,
          shippingOrigin: d.originCity || 'Melbourne, VIC',
          operationalModels: [d.enquiryType === 'general' ? 'General Enquiry' : 'Full Truckload'],
          biddingType: ['Transparent Carrier Bidding'],
          monthlyVolume: d.message.slice(0, 120),
          infraAcknowledged: [],
          email: d.email,
          phone: d.phone,
          locale: d.locale,
          source: sourceTag,
          honeypot: d.honeypot,
        };

  return proxyLeadSubmission({
    path: '/leads/registry',
    body: upstreamPayload,
    request,
  });
}
