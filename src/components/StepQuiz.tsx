import React from 'react';
import { CheckCircle2, XCircle, ArrowRight, HelpCircle } from 'lucide-react';
import type { ChapterData, ProgressState } from '../types/econ';
import { MathText } from './MathText';

interface StepQuizProps {
  chapter: ChapterData;
  progress: ProgressState;
  isCompleted: boolean;
  onAnswer: (questionId: string, selectedIndex: number, correct: boolean) => void;
  onCompleteAndNext: () => void;
}

const OPTION_LABELS = ['(A)', '(B)', '(C)', '(D)'];

export const StepQuiz: React.FC<StepQuizProps> = ({
  chapter,
  progress,
  isCompleted,
  onAnswer,
  onCompleteAndNext,
}) => {
  const answeredCount = chapter.quizzes.filter(
    (q) => progress.answeredQuizzes[q.id] !== undefined
  ).length;
  const correctCount = chapter.quizzes.filter(
    (q) => progress.answeredQuizzes[q.id]?.correct
  ).length;

  return (
    <div className="space-y-6">
      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs flex flex-wrap items-center justify-between gap-3">
        <div>
          <div className="flex items-center gap-2 text-indigo-700 font-semibold text-sm mb-1">
            <HelpCircle className="w-4 h-4" />
            <span>Step 3 · 老師練習題與高頻選擇題闖關</span>
          </div>
          <p className="text-sm text-slate-600">
            答錯的題目會自動加入左側「錯題本」，方便考前集中刷題。
          </p>
        </div>
        <div className="rounded-xl bg-indigo-50 border border-indigo-100 px-4 py-2 text-sm font-semibold text-indigo-900">
          進度：{answeredCount} / {chapter.quizzes.length} 題（答對 {correctCount} 題）
        </div>
      </div>

      <div className="space-y-5">
        {chapter.quizzes.map((q, idx) => {
          const record = progress.answeredQuizzes[q.id];
          return (
            <div
              key={q.id}
              className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs space-y-4"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-semibold uppercase tracking-wider text-indigo-600 bg-indigo-50 px-2.5 py-1 rounded-md">
                  Q{idx + 1} · {q.source}
                </span>
                {record && (
                  <span
                    className={`inline-flex items-center gap-1 text-xs font-bold px-2.5 py-1 rounded-full ${
                      record.correct
                        ? 'bg-emerald-50 text-emerald-700'
                        : 'bg-rose-50 text-rose-700'
                    }`}
                  >
                    {record.correct ? (
                      <>
                        <CheckCircle2 className="w-3.5 h-3.5" /> 答對
                      </>
                    ) : (
                      <>
                        <XCircle className="w-3.5 h-3.5" /> 已收錄至錯題本
                      </>
                    )}
                  </span>
                )}
              </div>

              <div className="text-slate-900 font-medium leading-relaxed">
                <MathText text={q.question} />
              </div>

              {q.table && (
                <div className="overflow-x-auto">
                  <table className="w-full text-sm border-collapse border border-slate-200 rounded-lg overflow-hidden">
                    <thead className="bg-slate-50">
                      <tr>
                        {q.table.headers.map((h, hi) => (
                          <th key={hi} className="border border-slate-200 px-3 py-1.5 text-left font-semibold text-slate-700">
                            {h}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {q.table.rows.map((row, ri) => (
                        <tr key={ri}>
                          {row.map((cell, ci) => (
                            <td key={ci} className="border border-slate-200 px-3 py-1.5 text-slate-700">
                              {cell}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}

              <div className="grid grid-cols-1 gap-2.5">
                {q.options.map((opt, oi) => {
                  const isSelected = record?.selectedIndex === oi;
                  const isAnswer = q.answerIndex === oi;
                  let style =
                    'border-slate-200 bg-white hover:border-indigo-300 hover:bg-indigo-50/40 text-slate-800';
                  if (record) {
                    if (isAnswer) {
                      style = 'border-emerald-500 bg-emerald-50 text-emerald-950 font-semibold';
                    } else if (isSelected && !isAnswer) {
                      style = 'border-rose-400 bg-rose-50 text-rose-900';
                    } else {
                      style = 'border-slate-100 bg-slate-50/50 text-slate-500';
                    }
                  }

                  return (
                    <button
                      key={oi}
                      onClick={() => onAnswer(q.id, oi, oi === q.answerIndex)}
                      className={`w-full text-left rounded-xl border px-4 py-3 text-sm transition cursor-pointer flex items-start gap-2.5 ${style}`}
                    >
                      <span className="font-bold shrink-0">{OPTION_LABELS[oi]}</span>
                      <span>
                        <MathText text={opt} />
                      </span>
                    </button>
                  );
                })}
              </div>

              {record && (
                <div className="rounded-xl bg-slate-50 border border-slate-200 px-4 py-3 text-sm text-slate-700 leading-relaxed">
                  <span className="font-bold text-slate-900">官方詳解：</span>
                  <MathText text={q.explanation} />
                </div>
              )}
            </div>
          );
        })}
      </div>

      <div className="flex justify-end">
        <button
          onClick={onCompleteAndNext}
          className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white shadow-xs hover:bg-indigo-700 transition cursor-pointer"
        >
          {isCompleted ? (
            <>
              <CheckCircle2 className="w-4 h-4" />
              <span>已完成測驗，前往 Step 4 計算與作圖自測</span>
            </>
          ) : (
            <>
              <span>標記測驗完成，前往 Step 4 計算與作圖自測</span>
              <ArrowRight className="w-4 h-4" />
            </>
          )}
        </button>
      </div>
    </div>
  );
};
