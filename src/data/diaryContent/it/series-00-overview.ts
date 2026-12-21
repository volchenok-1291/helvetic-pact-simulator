import raw from '../../../../diary/it/series-00-overview.md?raw';
import type { DiaryArticleBody } from '../../diary';
import { parseDiaryMarkdown } from '../../diaryMarkdown';

const body: DiaryArticleBody = parseDiaryMarkdown(raw);
export default body;
