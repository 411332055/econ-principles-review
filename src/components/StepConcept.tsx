import React from 'react';
import { BookOpen, Lightbulb, CheckCircle2, ArrowRight } from 'lucide-react';
import type { ChapterData } from '../types/econ';
import { MathBlock, MathText } from './MathText';

interface StepConceptProps {
  chapter: ChapterData;
  isCompleted: boolean;
  onCompleteAndNext: () => void;
}

export const StepConcept: React.FC<StepConceptProps> = ({
  chapter,
  isCompleted,
  onCompleteAndNext,
}) => {
  return (
    <div className="space-y-6">
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
        <div className="flex items-center gap-2 text-indigo-700 font-semibold text-sm mb-2">
          <BookOpen className="w-4 h-4" />
          <span>Step 1 · 核心觀念與公式建立</span>
        </div>
        <p className="text-slate-600 leading-relaxed">{chapter.overview}</p>
      </div>

      {/* Concept Cards */}
      <div className="space-y-4">
        {chapter.concepts.map((c) => (
          <section
            key={c.id}
            className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs"
          >
            <h3 className="text-lg font-bold text-slate-900 mb-2">{c.title}</h3>
            <p className="text-slate-600 mb-3">
              <MathText text={c.summary} />
            </p>

            {c.formula && (
              <div className="my-3">
                <MathBlock formula={c.formula} />
                {c.formulaNote && (
                  <p className="text-xs text-slate-500 mt-1">{c.formulaNote}</p>
                )}
              </div>
            )}

            <ul className="space-y-2 text-slate-700 text-sm leading-relaxed list-disc pl-5">
              {c.bullets.map((b, i) => (
                <li key={i}>
                  <MathText text={b} />
                </li>
              ))}
            </ul>

            {c.examTip && (
              <div className="mt-4 flex items-start gap-2.5 rounded-xl bg-amber-50 border border-amber-200/80 px-4 py-3 text-sm text-amber-900">
                <Lightbulb className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                <div>
                  <span className="font-semibold">林老師必考提醒：</span>
                  <MathText text={c.examTip} />
                </div>
              </div>
            )}
          </section>
        ))}
      </div>

      {/* Bilingual Glossary */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
        <h3 className="text-base font-bold text-slate-900 mb-3">
          中英專有名詞速查（對應英文選擇題）
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {chapter.terms.map((t, idx) => (
            <div
              key={idx}
              className="rounded-xl border border-slate-100 bg-slate-50/70 px-4 py-3"
            >
              <div className="font-semibold text-indigo-900 text-sm">{t.en}</div>
              <div className="text-slate-800 font-medium text-sm">{t.zh}</div>
              <div className="text-xs text-slate-500 mt-0.5">{t.note}</div>
            </div>
          ))}
        </div>
      </section>

      <div className="flex justify-end">
        <button
          onClick={onCompleteAndNext}
          className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white shadow-xs hover:bg-indigo-700 transition cursor-pointer"
        >
          {isCompleted ? (
            <>
              <CheckCircle2 className="w-4 h-4" />
              <span>已完成觀念，前往互動圖形實驗室</span>
            </>
          ) : (
            <>
              <span>標記觀念完成，前往 Step 2 互動圖形</span>
              <ArrowRight className="w-4 h-4" />
            </>
          )}
        </button>
      </div>
    </div>
  );
};
