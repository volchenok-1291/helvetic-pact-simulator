import { useState, type FormEvent } from 'react';
import { useTranslation } from 'react-i18next';
import { Check, Copy, MessageSquare, Send, ShieldCheck } from 'lucide-react';
import type { SupportedLang } from '../i18n';
import {
  FEEDBACK_CATEGORIES,
  FeedbackSchema,
  formatFeedbackSummary,
  type FeedbackCategory,
} from '../utils/feedback';

type SubmitState =
  | { status: 'idle' }
  | { status: 'submitting' }
  | { status: 'success' }
  | { status: 'unconfigured' }
  | { status: 'error' };

export function FeedbackPage() {
  const { t, i18n } = useTranslation();
  const lang = (i18n.language as SupportedLang) || 'en';

  const [category, setCategory] = useState<FeedbackCategory>('data_source');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [pageContext, setPageContext] = useState('');
  const [contact, setContact] = useState('');
  const [honeypot, setHoneypot] = useState('');

  const [errors, setErrors] = useState<Partial<Record<'subject' | 'message', string>>>({});
  const [copied, setCopied] = useState(false);
  const [submitState, setSubmitState] = useState<SubmitState>({ status: 'idle' });

  const categoryLabel = (cat: FeedbackCategory) => t(`feedback.cat_${cat}`);

  const validateForm = () => {
    const parsed = FeedbackSchema.safeParse({
      category,
      subject,
      message,
      pageContext,
      contact,
      honeypot,
    });
    if (parsed.success) {
      setErrors({});
      return parsed.data;
    }
    const nextErrors: Partial<Record<'subject' | 'message', string>> = {};
    for (const issue of parsed.error.issues) {
      if (issue.path[0] === 'subject') {
        nextErrors.subject = t('feedback.errSubject');
      }
      if (issue.path[0] === 'message') {
        nextErrors.message = t('feedback.errMessage');
      }
    }
    setErrors(nextErrors);
    return null;
  };

  const handleCopySummary = async () => {
    const valid = validateForm();
    if (!valid) return;

    const summary = formatFeedbackSummary(valid, lang, categoryLabel(valid.category));
    try {
      await navigator.clipboard.writeText(summary);
      setCopied(true);
      setTimeout(() => setCopied(false), 3000);
    } catch {
      setCopied(false);
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (honeypot.trim().length > 0) {
      setSubmitState({ status: 'success' });
      return;
    }

    const valid = validateForm();
    if (!valid) return;

    const endpoint = import.meta.env.VITE_FEEDBACK_ENDPOINT || '/api/feedback';
    setSubmitState({ status: 'submitting' });

    try {
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(valid),
      });

      if (res.ok) {
        setSubmitState({ status: 'success' });
        setSubject('');
        setMessage('');
        setPageContext('');
        setContact('');
      } else if (res.status === 501 || res.status === 404) {
        setSubmitState({ status: 'unconfigured' });
      } else {
        setSubmitState({ status: 'error' });
      }
    } catch {
      setSubmitState({ status: 'unconfigured' });
    }
  };

  return (
    <div className="max-w-3xl w-full mx-auto px-4 sm:px-6 py-8 sm:py-10 space-y-6">
      <header className="space-y-3 border-b border-slate-200 pb-6">
        <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-red-50 text-[#D52B1E] border border-red-200">
          <MessageSquare className="w-3.5 h-3.5" />
          <span>{t('feedback.badge')}</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-bold text-[#111111]">
          {t('feedback.title')}
        </h1>
        <p className="text-sm sm:text-base text-[#575B5F] leading-relaxed">
          {t('feedback.subtitle')}
        </p>
        <div className="inline-flex items-center gap-2 text-xs text-[#0F8B78] font-medium">
          <ShieldCheck className="w-4 h-4 shrink-0" />
          <span>{t('feedback.privacyNote')}</span>
        </div>
      </header>

      <form
        onSubmit={handleSubmit}
        noValidate
        className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6 space-y-5 relative"
      >
        {/* Honeypot anti-bot field (hidden from assistive tech & keyboard) */}
        <div className="sr-only" aria-hidden="true">
          <label htmlFor="feedback-website">{t('feedback.honeypotLabel')}</label>
          <input
            id="feedback-website"
            name="website"
            type="text"
            tabIndex={-1}
            autoComplete="off"
            value={honeypot}
            onChange={(e) => setHoneypot(e.target.value)}
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <label htmlFor="feedback-category" className="block text-xs font-semibold text-[#111111]">
              {t('feedback.categoryLabel')}
            </label>
            <select
              id="feedback-category"
              value={category}
              onChange={(e) => setCategory(e.target.value as FeedbackCategory)}
              className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-[#111111] focus:outline-none focus:border-[#D52B1E]"
            >
              {FEEDBACK_CATEGORIES.map((cat) => (
                <option key={cat} value={cat}>
                  {categoryLabel(cat)}
                </option>
              ))}
            </select>
          </div>

          <div className="space-y-1.5">
            <label htmlFor="feedback-context" className="block text-xs font-semibold text-[#111111]">
              {t('feedback.contextLabel')}
            </label>
            <input
              id="feedback-context"
              type="text"
              value={pageContext}
              onChange={(e) => setPageContext(e.target.value)}
              placeholder={t('feedback.contextPlaceholder')}
              className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-[#111111] focus:outline-none focus:border-[#D52B1E]"
            />
          </div>
        </div>

        <div className="space-y-1.5">
          <label htmlFor="feedback-subject" className="block text-xs font-semibold text-[#111111]">
            {t('feedback.subjectLabel')}
          </label>
          <input
            id="feedback-subject"
            type="text"
            required
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            placeholder={t('feedback.subjectPlaceholder')}
            className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-[#111111] focus:outline-none focus:border-[#D52B1E]"
          />
          {errors.subject && (
            <p className="text-xs text-[#D52B1E] font-medium">{errors.subject}</p>
          )}
        </div>

        <div className="space-y-1.5">
          <label htmlFor="feedback-message" className="block text-xs font-semibold text-[#111111]">
            {t('feedback.messageLabel')}
          </label>
          <textarea
            id="feedback-message"
            required
            rows={5}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder={t('feedback.messagePlaceholder')}
            className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-[#111111] focus:outline-none focus:border-[#D52B1E]"
          />
          {errors.message && (
            <p className="text-xs text-[#D52B1E] font-medium">{errors.message}</p>
          )}
        </div>

        <div className="space-y-1.5">
          <label htmlFor="feedback-contact" className="block text-xs font-semibold text-[#111111]">
            {t('feedback.contactLabel')}
          </label>
          <input
            id="feedback-contact"
            type="text"
            value={contact}
            onChange={(e) => setContact(e.target.value)}
            placeholder={t('feedback.contactPlaceholder')}
            className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-[#111111] focus:outline-none focus:border-[#D52B1E]"
          />
        </div>

        <div className="flex flex-wrap items-center gap-3 pt-1">
          <button
            type="submit"
            disabled={submitState.status === 'submitting'}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#D52B1E] hover:bg-[#B82218] disabled:opacity-60 text-white text-xs sm:text-sm font-semibold transition-colors"
          >
            <Send className="w-4 h-4" />
            <span>
              {submitState.status === 'submitting'
                ? t('feedback.submitting')
                : t('feedback.submitBtn')}
            </span>
          </button>

          <button
            type="button"
            onClick={handleCopySummary}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 text-[#111111] text-xs sm:text-sm font-semibold transition-colors"
          >
            {copied ? (
              <Check className="w-4 h-4 text-[#0F8B78]" />
            ) : (
              <Copy className="w-4 h-4 text-[#575B5F]" />
            )}
            <span>{copied ? t('feedback.copiedSummary') : t('feedback.copySummaryBtn')}</span>
          </button>
        </div>

        {submitState.status === 'success' && (
          <div role="status" className="rounded-lg border border-emerald-200 bg-emerald-50 p-3 text-xs sm:text-sm text-emerald-900">
            {t('feedback.submitSuccess')}
          </div>
        )}

        {submitState.status === 'unconfigured' && (
          <div role="status" className="rounded-lg border border-amber-200 bg-amber-50 p-3 text-xs sm:text-sm text-amber-950">
            {t('feedback.submitUnconfigured')}
          </div>
        )}

        {submitState.status === 'error' && (
          <div role="alert" className="rounded-lg border border-red-200 bg-red-50 p-3 text-xs sm:text-sm text-[#D52B1E]">
            {t('feedback.submitError')}
          </div>
        )}
      </form>
    </div>
  );
}
