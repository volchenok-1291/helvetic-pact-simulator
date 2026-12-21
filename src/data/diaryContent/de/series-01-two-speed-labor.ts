import raw from '../../../../diary/de/series-01-two-speed-labor.md?raw';
import type { DiaryArticleBody } from '../../diary';
import { parseDiaryMarkdown } from '../../diaryMarkdown';

const body: DiaryArticleBody = parseDiaryMarkdown(raw);
export default body;
