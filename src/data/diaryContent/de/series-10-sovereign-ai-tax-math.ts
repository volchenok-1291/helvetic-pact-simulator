import raw from '../../../../diary/de/series-10-sovereign-ai-tax-math.md?raw';
import type { DiaryArticleBody } from '../../diary';
import { parseDiaryMarkdown } from '../../diaryMarkdown';

const body: DiaryArticleBody = parseDiaryMarkdown(raw);
export default body;
