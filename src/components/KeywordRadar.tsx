import React, { useState, useMemo } from 'react';
import { Crosshair, Search, AlertTriangle } from 'lucide-react';
import { KEYWORD_RADAR } from '../data/radar';
import { MathBlock } from './MathText';

export const KeywordRadar: React.FC = () => {
  const [query, setQuery] = useState('');
  const [chapterFilter, setChapterFilter] = useState<'ALL' | 'Ch.4' | 'Ch.5' | 'Ch.6'>('ALL');

  const items = useMemo(() => {
    const q = query.trim().toLowerCase();
    return KEYWORD_RADAR.filter((item) => {
      if (chapterFilter !== 'ALL' && item.chapter !== chapterFilter) return false;
      if (!q) return true;
      return (
        item.keyword.toLowerCase().includes(q) ||
        item.zhKeyword.toLowerCase().includes(q) ||
        item.firstStep.toLowerCase().includes(q)
      );
    });
  }, [query, chapterFilter]);

  return (
    <div className="space-y-5">
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs space-y-4">
        <div>
          <div className="flex items-center gap-2 text-indigo-700 font-semibold text-sm mb-1">
            <Crosshair className="w-4 h-4" />
            <span>英文題型秒殺雷達（看到關鍵字 → 立刻知道套哪招）</span>
          </div>
          <p className="text-sm text-slate-600">
            考試看到英文題幹一時卡住？直接輸入或點選題目關鍵字，1 秒對應「第一步列式」與「最高頻扣分陷阱」。
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="搜尋英文或中文關鍵字（如 shut down, MRS, implicit, Giffen...）"
              className="w-full rounded-xl border border-slate-200 bg-slate-50/70 pl-10 pr-4 py-2.5 text-sm text-slate-800 focus:outline-none focus:border-indigo-400 focus:bg-white transition"
            />
          </div>
          <div className="flex gap-1.5">
            {(['ALL', 'Ch.4', 'Ch.5', 'Ch.6'] as const).map((ch) => (
              <button
                key={ch}
                onClick={() => setChapterFilter(ch)}
                className={`px-3.5 py-2 rounded-xl text-xs font-semibold transition cursor-pointer ${
                  chapterFilter === ch
                    ? 'bg-indigo-600 text-white'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200/70'
                }`}
              >
                {ch === 'ALL' ? '全部' : ch}
              </button>
            ))}
          </div>
        </div>
      </div>

      {items.length === 0 ? (
        <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center text-sm text-slate-500">
          找不到符合「{query}」的關鍵字，試試看別的字詞或切換為「全部」。
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {items.map((item) => (
            <div
              key={item.id}
              className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs flex flex-col justify-between space-y-3"
            >
              <div className="space-y-2.5">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <div className="font-bold text-indigo-900 text-sm leading-snug">
                      {item.keyword}
                    </div>
                    <div className="text-xs font-semibold text-slate-500 mt-0.5">
                      {item.zhKeyword}
                    </div>
                  </div>
                  <span className="text-[11px] font-bold px-2 py-0.5 rounded-full bg-indigo-50 text-indigo-700 shrink-0">
                    {item.chapter}
                  </span>
                </div>

                <p className="text-sm text-slate-700 leading-relaxed">{item.firstStep}</p>

                {item.formula && <MathBlock formula={item.formula} />}
              </div>

              <div className="rounded-xl bg-rose-50/70 border border-rose-200/70 px-3.5 py-2.5 text-xs text-rose-900 flex items-start gap-2">
                <AlertTriangle className="w-3.5 h-3.5 text-rose-600 shrink-0 mt-0.5" />
                <div>
                  <span className="font-bold">常見陷阱：</span>
                  {item.pitfall}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
