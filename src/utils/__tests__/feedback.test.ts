import { describe, expect, it } from 'vitest';
import { FeedbackSchema, formatFeedbackSummary } from '../feedback';

describe('Feedback validation & summary formatting', () => {
  it('accepts valid feedback payloads with empty honeypot', () => {
    const res = FeedbackSchema.safeParse({
      category: 'data_source',
      subject: 'BSV 2025 AHV figure check',
      message: 'Please verify the BSV 2025 AHV contribution share citation in Tab 5.',
      pageContext: 'Tab 5 — Sources & Lineage',
      contact: 'citizen@example.ch',
      honeypot: '',
    });
    expect(res.success).toBe(true);
  });

  it('rejects invalid categories, short subjects/messages, and populated honeypot', () => {
    expect(
      FeedbackSchema.safeParse({
        category: 'invalid_cat',
        subject: 'Valid subject',
        message: 'Valid message with enough length.',
        honeypot: '',
      }).success,
    ).toBe(false);

    expect(
      FeedbackSchema.safeParse({
        category: 'ui_bug',
        subject: 'ab',
        message: 'short',
        honeypot: '',
      }).success,
    ).toBe(false);

    expect(
      FeedbackSchema.safeParse({
        category: 'general',
        subject: 'Valid subject',
        message: 'Valid message with enough length.',
        honeypot: 'http://spam.example',
      }).success,
    ).toBe(false);
  });

  it('formats a structured Markdown summary cleanly', () => {
    const summary = formatFeedbackSummary(
      {
        category: 'policy_question',
        subject: 'BVG conversion rate',
        message: 'How does the 2027 threshold affect conversion?',
        pageContext: 'Tab 3',
        contact: '',
      },
      'fr',
      'Question de politique publique',
      '2026-12-20T15:00:00.000Z',
    );
    expect(summary).toContain('**Category:** Question de politique publique (policy_question)');
    expect(summary).toContain('**Locale:** fr');
    expect(summary).toContain('**Subject:** BVG conversion rate');
    expect(summary).toContain('How does the 2027 threshold affect conversion?');
  });
});
