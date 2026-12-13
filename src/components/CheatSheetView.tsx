import React from 'react';
import { FileText } from 'lucide-react';
import { midtermCheatSheet } from '../data/cheatsheet';
import { MathBlock, MathText } from './MathText';

export const CheatSheetView: React.FC = () => {
  return (
    <div className="space-y-6">
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
        <div className="flex items-center gap-2 text-slate-700 font-semibold text-sm mb-1">
          <FileText className="w-4 h-4 text-indigo-600" />
          <span>期中基礎速查表（Ch.1 – Ch.3）</span>
        </div>
        <p className="text-sm text-slate-600">
          期中考（11/5）已涵蓋這三章；這裡濃縮了核心公式與結論，方便你在複習期末範圍（Ch.4–Ch.6）時隨時回頭對照。
        </p>
      </div>

      {midtermCheatSheet.map((sec) => (
        <section
          key={sec.id}
          className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs space-y-4"
        >
          <div>
            <div className="text-xs font-bold uppercase tracking-wider text-indigo-600">
              {sec.chapter}
            </div>
            <h3 className="text-lg font-bold text-slate-900 mt-0.5">{sec.title}</h3>
          </div>

          <div className="space-y-4">
            {sec.items.map((item, i) => (
              <div
                key={i}
                className="rounded-xl bg-slate-50/70 border border-slate-100 p-4 space-y-2"
              >
                <div className="font-semibold text-slate-900 text-sm">{item.heading}</div>
                {item.formula && <MathBlock formula={item.formula} />}
                <ul className="list-disc pl-5 text-sm text-slate-700 space-y-1.5">
                  {item.points.map((pt, pi) => (
                    <li key={pi}>
                      <MathText text={pt} />
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>
      ))}
    </div>
  );
};
