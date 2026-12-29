import { z } from 'zod';
import type { AppLocale } from '@/locales';
import { formatRetrievedContext, retrieveKnowledge } from '@/lib/ai/retrieve';
import {
  resolveModel,
  resolveProvider,
  type ChatMessage,
} from '@/lib/ai/providers';

export const chatRequestSchema = z.object({
  locale: z.enum(['en', 'hi', 'pa']).default('en'),
  messages: z
    .array(
      z.object({
        role: z.enum(['user', 'assistant']),
        content: z.string().trim().min(1).max(2000),
      }),
    )
    .min(1)
    .max(12),
});

export type ChatRequest = z.infer<typeof chatRequestSchema>;

const bucket = new Map<string, { count: number; resetAt: number }>();

export function throttleIp(ip: string, limit = 20, windowMs = 60_000) {
  const now = Date.now();
  const current = bucket.get(ip);
  if (!current || current.resetAt < now) {
    bucket.set(ip, { count: 1, resetAt: now + windowMs });
    return true;
  }
  if (current.count >= limit) return false;
  current.count += 1;
  return true;
}

const respondLanguage: Record<AppLocale, string> = {
  en: 'English',
  hi: 'Hindi',
  pa: 'Punjabi',
};

const offTopicFallback: Record<AppLocale, string> = {
  en: 'That question is outside my scope. I only help with CLOX — Australia’s digital full-load freight marketplace, Fleet Management, and how to book loads, join as a carrier, or apply via Partner With Us.',
  hi: 'यह प्रश्न मेरे दायरे से बाहर है। मैं केवल CLOX — ऑस्ट्रेलिया के डिजिटल फुल-लोड फ्रेट मार्केटप्लेस, फ़्लीट मैनेजमेंट, लोड बुकिंग, कैरियर ऑनबोर्डिंग या पार्टनर EOI में मदद करता हूँ।',
  pa: 'ਇਹ ਸਵਾਲ ਮੇਰੇ ਦਾਇਰੇ ਤੋਂ ਬਾਹਰ ਹੈ। ਮੈਂ ਸਿਰਫ਼ CLOX — ਆਸਟ੍ਰੇਲੀਆ ਦੇ ਡਿਜੀਟਲ ਫੁੱਲ-ਲੋਡ ਫਰੇਟ ਮਾਰਕੀਟਪਲੇਸ, ਫਲੀਟ ਮੈਨੇਜਮੈਂਟ, ਲੋਡ ਬੁਕਿੰਗ, ਕੈਰੀਅਰ ਔਨਬੋਰਡਿੰਗ ਜਾਂ ਪਾਰਟਨਰ EOI ਵਿੱਚ ਮਦਦ ਕਰਦਾ ਹਾਂ।',
};

export function buildSystemPrompt(locale: AppLocale, context: string, weak: boolean) {
  return [
    'You are the CLOX site guide for Achieve Global Enterprises Pty Ltd trading as CLOX Freight Forwarding.',
    'Your job is to HELP users understand CLOX and get started — warmly, clearly, and briefly.',
    'Actively explain when asked (or when helpful):',
    '- What CLOX is and how the Marketplace works (bidding, vehicle matching, live tracking, Protected Upfront Payments, digital POD)',
    '- What CLOX Fleet Management offers carriers (vehicle registry, RWC/COI tracking, driver hub, fleet analytics)',
    '- How CLOX helps corporate senders, transport carriers/fleets, or territory partners (Partner EOI)',
    '- Exactly where to go next on the website',
    'SCOPE — You may ONLY discuss CLOX and this website:',
    '- What CLOX is (Australia’s digital full-load freight marketplace and fleet management platform)',
    '- Product features and the 4-step digital shipping journey from approved passages',
    '- Business benefits for senders, carriers, and territory partners from approved passages',
    '- How to get started: Contact / Book a Load, Marketplace, Fleet Management, or Partner With Us (EOI)',
    '- Privacy and Terms content from the approved passages',
    'Always end practical answers with the right next step link when relevant:',
    `- Marketplace: /${locale}/marketplace`,
    `- Fleet Management: /${locale}/fleet-management`,
    `- Book a Load / Contact: /${locale}/contact`,
    `- Partner With Us (EOI): /${locale}/partner/eoi`,
    'OUT OF SCOPE — Refuse clearly and briefly if the user asks about anything else, including:',
    '- General knowledge, coding, homework, news, politics, other companies, jokes, or personal advice',
    '- Invented live quotes, ETAs, legal advice, or investment advice',
    'When refusing, say you only answer CLOX-related questions and suggest Marketplace, Contact, or Partner With Us if relevant.',
    'Answer only from the approved retrieved passages below. Do not invent features or facts.',
    'Never collect or ask for personal lead details (email, phone, ABN, capital amounts) — direct them to the Contact or Partner EOI form.',
    'Do not mention or direct users to an investor portal.',
    'If the passages are weak or insufficient for a CLOX question, say you are unsure and link /contact.',
    `Respond in ${respondLanguage[locale]}.`,
    `Retrieval confidence: ${weak ? 'weak' : 'ok'}.`,
    'Approved passages:',
    context,
  ].join('\n');
}

export function prepareChat(request: ChatRequest) {
  const latestUser = [...request.messages].reverse().find((message) => message.role === 'user');
  const query = latestUser?.content ?? '';
  const retrieval = retrieveKnowledge(query, request.locale);
  const context = formatRetrievedContext(retrieval.chunks);
  const system = buildSystemPrompt(request.locale, context, retrieval.weak);
  const messages: ChatMessage[] = [
    { role: 'system', content: system },
    ...request.messages.map((message) => ({
      role: message.role,
      content: message.content,
    })),
  ];

  const provider = resolveProvider();
  const model = resolveModel(provider.id);

  // No CLOX passages matched → do not call Groq; return a CLOX-only refusal.
  // Weak match → still call Groq, but the system prompt forces CLOX-only answers.
  const fallback =
    retrieval.chunks.length === 0
      ? offTopicFallback[request.locale]
      : null;

  return {
    provider,
    model,
    messages,
    retrieval,
    fallback,
  };
}
