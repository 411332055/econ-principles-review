import React, { useState } from 'react';
import { BookmarkCheck, CheckCircle2, Trash2 } from 'lucide-react';
import { getAllQuizzes } from '../data/chapters';
import { MathText } from './MathText';

interface MistakeBookProps {
  mistakeIds: string[];
  onRemoveMistake: (id: string) => void;
}

const OPTION_LABELS = ['(A)', '(B)', '(C)', '(D)'];

export const MistakeBook: React.FC<MistakeBookProps> = ({
  mistakeIds,
  onRemoveMistake,
}) => {
  const allQuizzes = getAllQuizzes();
  const mistakeItems = allQuizzes.filter((q) => mistakeIds.includes(q.id));
  const [retryState, setRetryState] = useState<Record<string, number>>({});

  if (mistakeItems.length === 0) {
    return (
      <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center space-y-3">
        <BookmarkCheck className="w-10 h-10 text-emerald-500 mx-auto" />
        <h2 className="text-lg font-bold text-slate-900">目前錯題本是空的！</h2>
        <p className="text-sm text-slate-600">
          前往各章節的「Step 3 習題闖關」作答，答錯的題目會自動集中到這裡讓你考前重點複習。
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-5">
      <div className="rounded-2xl border border-rose-200 bg-rose-50/60 p-5">
        <h2 className="text-lg font-bold text-rose-950">
          考前錯題本（共 {mistakeItems.length} 題待突破）
        </h2>
        <p className="text-sm text-rose-800 mt-1">
          重新作答並選對後，可以點擊「已掌握，移出錯題本」清掉這題！
        </p>
      </div>

      {mistakeItems.map((q) => {
        const picked = retryState[q.id];
        const hasPicked = picked !== undefined;
        const isCorrect = picked === q.answerIndex;

        return (
          <div
            key={q.id}
            className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs space-y-4"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-semibold text-rose-700 bg-rose-50 px-2.5 py-1 rounded-md">
                {q.chapterCode} · {q.source}
              </span>
              <button
                onClick={() => onRemoveMistake(q.id)}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-emerald-700 transition cursor-pointer"
              >
                {isCorrect ? (
                  <>
                    <CheckCircle2 className="w-4 h-4 text-emerald-600" /> 已掌握，移出錯題本
                  </>
                ) : (
                  <>
                    <Trash2 className="w-3.5 h-3.5" /> 移出
                  </>
                )}
              </button>
            </div>

            <div className="text-slate-900 font-medium leading-relaxed">
              <MathText text={q.question} />
            </div>

            <div className="grid grid-cols-1 gap-2">
              {q.options.map((opt, oi) => {
                let style = 'border-slate-200 hover:border-indigo-300 bg-white text-slate-800';
                if (hasPicked) {
                  if (oi === q.answerIndex) {
                    style = 'border-emerald-500 bg-emerald-50 text-emerald-950 font-semibold';
                  } else if (oi === picked) {
                    style = 'border-rose-400 bg-rose-50 text-rose-900';
                  } else {
                    style = 'border-slate-100 bg-slate-50/50 text-slate-400';
                  }
                }
                return (
                  <button
                    key={oi}
                    onClick={() => setRetryState((prev) => ({ ...prev, [q.id]: oi }))}
                    className={`w-full text-left rounded-xl border px-4 py-2.5 text-sm transition cursor-pointer flex items-start gap-2.5 ${style}`}
                  >
                    <span className="font-bold shrink-0">{OPTION_LABELS[oi]}</span>
                    <span>
                      <MathText text={opt} />
                    </span>
                  </button>
                );
              })}
            </div>

            {hasPicked && (
              <div className="rounded-xl bg-slate-50 border border-slate-200 px-4 py-3 text-sm text-slate-700">
                <span className="font-bold text-slate-900">詳解：</span>
                <MathText text={q.explanation} />
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
};
