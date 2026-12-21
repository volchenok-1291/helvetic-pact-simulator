import rawEn from '../../../diary/en/field-notes-01-stress-testing-pension-housing.md?raw';
import type { SupportedLang } from '../../i18n';
import type { DiaryArticleBody } from '../diary';
import { parseDiaryMarkdown } from '../diaryMarkdown';

const content: Partial<Record<SupportedLang, DiaryArticleBody>> = {
  en: parseDiaryMarkdown(rawEn),
};

export default content;
