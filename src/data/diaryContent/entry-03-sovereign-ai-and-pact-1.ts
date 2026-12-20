import rawEn from '../../../diary/en/entry-03-sovereign-ai-and-pact-1.md?raw';
import type { SupportedLang } from '../../i18n';
import type { DiaryArticleBody } from '../diary';
import { parseDiaryMarkdown } from '../diaryMarkdown';

const content: Partial<Record<SupportedLang, DiaryArticleBody>> = {
  en: parseDiaryMarkdown(rawEn),
};

export default content;
