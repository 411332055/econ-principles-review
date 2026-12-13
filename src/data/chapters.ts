import type { ChapterData, ChapterId, QuizQuestion } from '../types/econ';
import { ch4Data } from './ch4';
import { ch5Data } from './ch5';
import { ch6Data } from './ch6';

export const CHAPTERS: ChapterData[] = [ch4Data, ch5Data, ch6Data];

export function getChapter(id: ChapterId): ChapterData {
  return CHAPTERS.find((c) => c.id === id) ?? ch4Data;
}

export function getAllQuizzes(): (QuizQuestion & { chapterId: ChapterId; chapterCode: string })[] {
  return CHAPTERS.flatMap((ch) =>
    ch.quizzes.map((q) => ({
      ...q,
      chapterId: ch.id,
      chapterCode: ch.code,
    }))
  );
}
