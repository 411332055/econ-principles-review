import React, { useState } from 'react';
import { PenTool, Lightbulb, Eye, EyeOff, CheckCircle2 } from 'lucide-react';
import type { ChapterData } from '../types/econ';
import { MathBlock, MathText } from './MathText';

interface StepWorkedProps {
  chapter: ChapterData;
  isCompleted: boolean;
  onComplete: () => void;
}

export const StepWorked: React.FC<StepWorkedProps> = ({
  chapter,
  isCompleted,
  onComplete,
}) => {
  const [hintLevel, setHintLevel] = useState<Record<string, number>>({});
  const [showSolution, setShowSolution] = useState<Record<string, boolean>>({});

  return (
    <div className="space-y-6">
      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
        <div className="flex items-center gap-2 text-indigo-700 font-semibold text-sm mb-1">
          <PenTool className="w-4 h-4" />
          <span>Step 4 · 經典計算與作圖題自測</span>
        </div>
        <p className="text-sm text-slate-600">
          先自己拿紙筆列式或畫草圖，卡住再按「看提示」，最後展開完整官方詳解核對步驟！
        </p>
      </div>

      <div className="space-y-5">
        {chapter.workedExamples.map((ex, idx) => {
          const revealedHints = hintLevel[ex.id] ?? 0;
          const isOpen = !!showSolution[ex.id];
          return (
            <section
              key={ex.id}
              className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs space-y-4"
            >
              <div>
                <span className="text-xs font-semibold text-amber-700 bg-amber-50 border border-amber-200/80 px-2.5 py-1 rounded-md">
                  計算/作圖 #{idx + 1} · {ex.source}
                </span>
                <h3 className="text-lg font-bold text-slate-900 mt-2">{ex.title}</h3>
              </div>

              <p className="text-slate-700 leading-relaxed text-sm">
                <MathText text={ex.prompt} />
              </p>

              {ex.table && (
                <div className="overflow-x-auto">
                  <table className="w-full text-sm border-collapse border border-slate-200">
                    <thead className="bg-slate-50">
                      <tr>
                        {ex.table.headers.map((h, i) => (
                          <th key={i} className="border border-slate-200 px-3 py-1.5 text-left font-semibold text-slate-700">
                            {h}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {ex.table.rows.map((r, ri) => (
                        <tr key={ri}>
                          {r.map((cell, ci) => (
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

              <div className="flex flex-wrap gap-2.5 pt-1">
                {revealedHints < ex.hints.length && (
                  <button
                    onClick={() =>
                      setHintLevel((prev) => ({ ...prev, [ex.id]: (prev[ex.id] ?? 0) + 1 }))
                    }
                    className="inline-flex items-center gap-1.5 rounded-xl border border-amber-300 bg-amber-50 px-3.5 py-2 text-xs font-semibold text-amber-900 hover:bg-amber-100 transition cursor-pointer"
                  >
                    <Lightbulb className="w-3.5 h-3.5" />
                    看提示 ({revealedHints}/{ex.hints.length})
                  </button>
                )}

                <button
                  onClick={() =>
                    setShowSolution((prev) => ({ ...prev, [ex.id]: !prev[ex.id] }))
                  }
                  className="inline-flex items-center gap-1.5 rounded-xl border border-indigo-200 bg-indigo-50 px-3.5 py-2 text-xs font-semibold text-indigo-800 hover:bg-indigo-100 transition cursor-pointer"
                >
                  {isOpen ? (
                    <>
                      <EyeOff className="w-3.5 h-3.5" /> 隱藏完整詳解
                    </>
                  ) : (
                    <>
                      <Eye className="w-3.5 h-3.5" /> 展開完整詳解
                    </>
                  )}
                </button>
              </div>

              {revealedHints > 0 && (
                <div className="space-y-2">
                  {ex.hints.slice(0, revealedHints).map((h, hi) => (
                    <div
                      key={hi}
                      className="rounded-xl bg-amber-50/60 border border-amber-200/70 px-4 py-2.5 text-xs text-amber-950"
                    >
                      <strong>提示 {hi + 1}：</strong>
                      <MathText text={h} />
                    </div>
                  ))}
                </div>
              )}

              {isOpen && (
                <div className="rounded-xl bg-slate-50 border border-slate-200 p-4 space-y-3">
                  {ex.solutionSteps.map((st, si) => (
                    <div key={si} className="space-y-1">
                      <div className="text-sm font-bold text-indigo-900">{st.label}</div>
                      <p className="text-sm text-slate-700 whitespace-pre-line leading-relaxed">
                        <MathText text={st.content} />
                      </p>
                      {st.formula && <MathBlock formula={st.formula} />}
                    </div>
                  ))}
                </div>
              )}
            </section>
          );
        })}
      </div>

      <div className="flex justify-end">
        <button
          onClick={onComplete}
          className={`inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold shadow-xs transition cursor-pointer ${
            isCompleted
              ? 'bg-emerald-600 text-white hover:bg-emerald-700'
              : 'bg-indigo-600 text-white hover:bg-indigo-700'
          }`}
        >
          <CheckCircle2 className="w-4 h-4" />
          <span>{isCompleted ? '本章計算自測已完成！' : '完成本章所有循序複習'}</span>
        </button>
      </div>
    </div>
  );
};
