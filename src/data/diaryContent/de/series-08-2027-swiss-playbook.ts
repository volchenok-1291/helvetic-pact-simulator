import raw from '../../../../diary/de/series-08-2027-swiss-playbook.md?raw';
import type { DiaryArticleBody } from '../../diary';
import { parseDiaryMarkdown } from '../../diaryMarkdown';

const body: DiaryArticleBody = parseDiaryMarkdown(raw);
export default body;
