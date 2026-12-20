import { z } from 'zod';
import type { SupportedLang } from '../i18n';

export const FEEDBACK_CATEGORIES = [
  'data_source',
  'ui_bug',
  'policy_question',
  'general',
] as const;

export type FeedbackCategory = (typeof FEEDBACK_CATEGORIES)[number];

export const FeedbackSchema = z.object({
  category: z.enum(FEEDBACK_CATEGORIES),
  subject: z.string().trim().min(3).max(120),
  message: z.string().trim().min(10).max(4000),
  pageContext: z.string().trim().max(200).optional().default(''),
  contact: z.string().trim().max(160).optional().default(''),
  honeypot: z.string().max(0),
});

export type FeedbackPayload = z.infer<typeof FeedbackSchema>;

export function formatFeedbackSummary(
  payload: Pick<FeedbackPayload, 'category' | 'subject' | 'message' | 'pageContext' | 'contact'>,
  lang: SupportedLang,
  categoryLabel: string,
  timestampIso = new Date().toISOString(),
): string {
  const lines = [
    '### Helvetic Pact Simulator — Community Feedback',
    `- **Category:** ${categoryLabel} (${payload.category})`,
    `- **Locale:** ${lang}`,
    `- **Timestamp:** ${timestampIso}`,
    ...(payload.pageContext ? [`- **Page / Context:** ${payload.pageContext}`] : []),
    ...(payload.contact ? [`- **Contact:** ${payload.contact}`] : []),
    `- **Subject:** ${payload.subject}`,
    '',
    payload.message,
  ];
  return lines.join('\n');
}
