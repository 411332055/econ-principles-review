import React, { useState, useMemo } from 'react';
import { Sliders, ArrowRight, CheckCircle2 } from 'lucide-react';
import type { ChapterId } from '../types/econ';
import {
  computeBudgetModel,
  evaluateCostAt,
  findMinAtcPoint,
  generateCostSeries,
  computeCompetitiveDecision,
} from '../lib/econMath';

interface StepLabProps {
  chapterId: ChapterId;
  isCompleted: boolean;
  onCompleteAndNext: () => void;
}

// ============================================================================
// Ch.4 Lab: Budget Line Slider + SE/IE Step-by-Step Decomposition
// ============================================================================
const Ch4Lab: React.FC = () => {
  const [mode, setMode] = useState<'budget' | 'seie'>('budget');
  const [income, setIncome] = useState(120);
  const [px, setPx] = useState(10);
  const [py, setPy] = useState(10);

  const [prefType, setPrefType] = useState<'normal' | 'complement'>('normal');
  const [seStep, setSeStep] = useState<1 | 2 | 3>(1);

  const model = useMemo(() => computeBudgetModel({ income, px, py }), [income, px, py]);

  // SVG coordinate helper for [0..35] domain
  const W = 440;
  const H = 310;
  const pad = { l: 48, r: 24, t: 20, b: 40 };
  const maxAxis = 32;
  const sx = (x: number) => pad.l + (Math.min(x, maxAxis) / maxAxis) * (W - pad.l - pad.r);
  const sy = (y: number) => H - pad.b - (Math.min(y, maxAxis) / maxAxis) * (H - pad.t - pad.b);

  const icPath = model.indifferencePoints
    .filter((p) => p.x <= maxAxis && p.y <= maxAxis)
    .map((p, i) => `${i === 0 ? 'M' : 'L'} ${sx(p.x).toFixed(1)} ${sy(p.y).toFixed(1)}`)
    .join(' ');

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2">
        <button
          onClick={() => setMode('budget')}
          className={`rounded-xl px-4 py-2 text-sm font-semibold transition cursor-pointer ${
            mode === 'budget'
              ? 'bg-indigo-600 text-white'
              : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-50'
          }`}
        >
          實驗 A：預算線與無異曲線切點
        </button>
        <button
          onClick={() => setMode('seie')}
          className={`rounded-xl px-4 py-2 text-sm font-semibold transition cursor-pointer ${
            mode === 'seie'
              ? 'bg-indigo-600 text-white'
              : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-50'
          }`}
        >
          實驗 B：替代效果 vs 所得效果（步驟分解）
        </button>
      </div>

      {mode === 'budget' ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 rounded-2xl border border-slate-200 bg-white p-5">
          <div className="lg:col-span-7">
            <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto bg-slate-50/50 rounded-xl border border-slate-100">
              {/* Grid */}
              {[8, 16, 24].map((v) => (
                <g key={v}>
                  <line x1={sx(v)} y1={pad.t} x2={sx(v)} y2={H - pad.b} stroke="#e2e8f0" strokeDasharray="3 3" />
                  <line x1={pad.l} y1={sy(v)} x2={W - pad.r} y2={sy(v)} stroke="#e2e8f0" strokeDasharray="3 3" />
                </g>
              ))}
              {/* Axes */}
              <line x1={pad.l} y1={pad.t} x2={pad.l} y2={H - pad.b} stroke="#334155" strokeWidth="2" />
              <line x1={pad.l} y1={H - pad.b} x2={W - pad.r} y2={H - pad.b} stroke="#334155" strokeWidth="2" />
              <text x={W - pad.r} y={H - 12} textAnchor="end" className="text-xs fill-slate-600 font-semibold">
                財貨 X 數量
              </text>
              <text x={14} y={pad.t + 10} className="text-xs fill-slate-600 font-semibold">
                財貨 Y
              </text>

              {/* Budget Line */}
              <line
                x1={sx(0)}
                y1={sy(model.maxY)}
                x2={sx(model.maxX)}
                y2={sy(0)}
                stroke="#4f46e5"
                strokeWidth="2.8"
              />

              {/* Indifference Curve */}
              {icPath && <path d={icPath} fill="none" stroke="#d97706" strokeWidth="2.5" />}

              {/* Optimum Point */}
              {model.optX <= maxAxis && model.optY <= maxAxis && (
                <g>
                  <line x1={sx(model.optX)} y1={sy(model.optY)} x2={sx(model.optX)} y2={H - pad.b} stroke="#94a3b8" strokeDasharray="4 3" />
                  <line x1={pad.l} y1={sy(model.optY)} x2={sx(model.optX)} y2={sy(model.optY)} stroke="#94a3b8" strokeDasharray="4 3" />
                  <circle cx={sx(model.optX)} cy={sy(model.optY)} r="6" fill="#0f766e" stroke="#fff" strokeWidth="2" />
                  <text x={sx(model.optX) + 8} y={sy(model.optY) - 8} className="text-xs fill-teal-800 font-bold">
                    E* ({model.optX.toFixed(1)}, {model.optY.toFixed(1)})
                  </text>
                </g>
              )}

              {/* Intercept labels */}
              <text x={pad.l - 6} y={sy(model.maxY) + 4} textAnchor="end" className="text-[11px] fill-indigo-700 font-semibold">
                {model.maxY.toFixed(1)}
              </text>
              <text x={sx(model.maxX)} y={H - pad.b + 16} textAnchor="middle" className="text-[11px] fill-indigo-700 font-semibold">
                {model.maxX.toFixed(1)}
              </text>
            </svg>
          </div>

          <div className="lg:col-span-5 flex flex-col justify-between space-y-4">
            <div className="space-y-4">
              <div>
                <div className="flex justify-between text-sm font-medium mb-1">
                  <span>所得 I</span>
                  <span className="text-indigo-700 font-bold">${income}</span>
                </div>
                <input type="range" min={60} max={240} step={10} value={income} onChange={(e) => setIncome(Number(e.target.value))} className="w-full accent-indigo-600" />
              </div>
              <div>
                <div className="flex justify-between text-sm font-medium mb-1">
                  <span>X 價格 Px</span>
                  <span className="text-indigo-700 font-bold">${px}</span>
                </div>
                <input type="range" min={5} max={20} step={1} value={px} onChange={(e) => setPx(Number(e.target.value))} className="w-full accent-indigo-600" />
              </div>
              <div>
                <div className="flex justify-between text-sm font-medium mb-1">
                  <span>Y 價格 Py</span>
                  <span className="text-indigo-700 font-bold">${py}</span>
                </div>
                <input type="range" min={5} max={20} step={1} value={py} onChange={(e) => setPy(Number(e.target.value))} className="w-full accent-indigo-600" />
              </div>
            </div>

            <div className="rounded-xl bg-slate-50 border border-slate-200 p-4 text-sm space-y-1.5">
              <div className="font-bold text-slate-900">即時均衡指標</div>
              <div>預算線斜率（-Px/Py）：<span className="font-semibold text-indigo-700">{model.slope.toFixed(2)}</span></div>
              <div>最適切點（MRS = Px/Py）：<span className="font-semibold text-teal-700">X* = {model.optX.toFixed(1)}, Y* = {model.optY.toFixed(1)}</span></div>
              <p className="text-xs text-slate-500 pt-1">
                試試把 Px 調低：觀察預算線繞 Y 軸截距往右旋轉、切點往右移，這就是需求曲線往右下方傾斜的由來！
              </p>
            </div>
          </div>
        </div>
      ) : (
        <div className="rounded-2xl border border-slate-200 bg-white p-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex gap-2">
              <button
                onClick={() => { setPrefType('normal'); setSeStep(1); }}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer ${
                  prefType === 'normal' ? 'bg-amber-600 text-white' : 'bg-slate-100 text-slate-700'
                }`}
              >
                一般無異曲線（正常財）
              </button>
              <button
                onClick={() => { setPrefType('complement'); setSeStep(1); }}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer ${
                  prefType === 'complement' ? 'bg-amber-600 text-white' : 'bg-slate-100 text-slate-700'
                }`}
              >
                完全互補 L 型（Ch.4 作業 #7、#11）
              </button>
            </div>
            <div className="flex gap-1.5">
              {([1, 2, 3] as const).map((st) => (
                <button
                  key={st}
                  onClick={() => setSeStep(st)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer ${
                    seStep === st ? 'bg-indigo-600 text-white' : 'bg-slate-100 text-slate-600'
                  }`}
                >
                  Step {st}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
            <div className="lg:col-span-7">
              <svg viewBox="0 0 420 280" className="w-full h-auto bg-slate-50/50 rounded-xl border border-slate-100">
                <line x1="44" y1="20" x2="44" y2="240" stroke="#334155" strokeWidth="2" />
                <line x1="44" y1="240" x2="395" y2="240" stroke="#334155" strokeWidth="2" />
                <text x="392" y="264" textAnchor="end" className="text-xs fill-slate-600 font-semibold">X（如咖啡）</text>
                <text x="12" y="28" className="text-xs fill-slate-600 font-semibold">Y（如奶精）</text>

                {/* Original Budget Line */}
                <line x1="44" y1="50" x2="210" y2="240" stroke="#475569" strokeWidth="2" />
                {/* New Budget Line (Px falls) */}
                {seStep >= 2 && <line x1="44" y1="50" x2="355" y2="240" stroke="#dc2626" strokeWidth="2.2" />}

                {prefType === 'normal' ? (
                  <>
                    {/* U1 */}
                    <path d="M 85 52 Q 130 170 250 215" fill="none" stroke="#334155" strokeWidth="2.2" />
                    <text x="255" y="218" className="text-xs fill-slate-700 font-bold">U1</text>
                    {/* Point a */}
                    <circle cx="128" cy="146" r="5" fill="#1e293b" />
                    <text x="115" y="140" className="text-xs font-bold fill-slate-900">a</text>
                    <line x1="128" y1="146" x2="128" y2="240" stroke="#94a3b8" strokeDasharray="3 3" />

                    {/* Step 2: Compensated dashed line + point b */}
                    {seStep >= 2 && (
                      <>
                        <line x1="44" y1="108" x2="262" y2="240" stroke="#dc2626" strokeWidth="1.6" strokeDasharray="5 4" />
                        <circle cx="163" cy="180" r="5" fill="#d97706" />
                        <text x="168" y="176" className="text-xs font-bold fill-amber-700">b</text>
                        <line x1="163" y1="180" x2="163" y2="240" stroke="#d97706" strokeDasharray="3 3" />
                      </>
                    )}
                    {/* Step 3: U2 + point c */}
                    {seStep >= 3 && (
                      <>
                        <path d="M 145 45 Q 195 145 330 182" fill="none" stroke="#dc2626" strokeWidth="2.2" />
                        <text x="334" y="185" className="text-xs fill-red-700 font-bold">U2</text>
                        <circle cx="205" cy="148" r="5.5" fill="#dc2626" />
                        <text x="212" y="140" className="text-xs font-bold fill-red-700">c</text>
                        <line x1="205" y1="148" x2="205" y2="240" stroke="#dc2626" strokeDasharray="3 3" />
                      </>
                    )}
                  </>
                ) : (
                  <>
                    {/* L-shaped U1 */}
                    <path d="M 128 50 L 128 146 L 285 146" fill="none" stroke="#334155" strokeWidth="2.2" />
                    <text x="290" y="150" className="text-xs fill-slate-700 font-bold">U1</text>
                    <circle cx="128" cy="146" r="5" fill="#1e293b" />
                    <text x="112" y="144" className="text-xs font-bold fill-slate-900">a</text>
                    <line x1="128" y1="146" x2="128" y2="240" stroke="#94a3b8" strokeDasharray="3 3" />

                    {/* Step 2: Compensated line still touches corner a -> SE = 0! */}
                    {seStep >= 2 && (
                      <line x1="44" y1="95" x2="282" y2="240" stroke="#dc2626" strokeWidth="1.6" strokeDasharray="5 4" />
                    )}
                    {/* Step 3: L-shaped U2 + point c */}
                    {seStep >= 3 && (
                      <>
                        <path d="M 168 38 L 168 125 L 325 125" fill="none" stroke="#dc2626" strokeWidth="2.2" />
                        <text x="330" y="129" className="text-xs fill-red-700 font-bold">U2</text>
                        <circle cx="168" cy="125" r="5.5" fill="#dc2626" />
                        <text x="174" y="118" className="text-xs font-bold fill-red-700">c</text>
                        <line x1="168" y1="125" x2="168" y2="240" stroke="#dc2626" strokeDasharray="3 3" />
                      </>
                    )}
                  </>
                )}
              </svg>
            </div>
            <div className="lg:col-span-5 rounded-xl bg-amber-50/70 border border-amber-200 p-4 text-sm space-y-2">
              <div className="font-bold text-amber-950">
                {seStep === 1 && 'Step 1：原均衡點 a（U1 與原預算線相切）'}
                {seStep === 2 && 'Step 2：Px 下降 → 畫出虛線（平行新預算線且切於 U1）'}
                {seStep === 3 && 'Step 3：移至新均衡 c（TE = SE + IE）'}
              </div>
              <p className="text-slate-700 leading-relaxed">
                {prefType === 'normal'
                  ? seStep === 1
                    ? '起始消費組合位於點 a。現在假設 X 商品降價（Px 下降），預算線往右旋轉。'
                    : seStep === 2
                    ? '為了剝離「替代效果」，假想拿走部分所得讓消費者退回原無異曲線 U1（紅虛線），切點從 a 移到 b：這段就是替代效果（SE：a → b）。'
                    : '把實質所得還給消費者，預算線外移切到更高無異曲線 U2 的點 c：b → c 為所得效果（IE）。總效果 TE (a → c) = SE + IE！'
                  : seStep === 1
                  ? '咖啡與奶精為完全互補（1:1 搭配），無異曲線為 L 型，起始點位於折點 a。'
                  : seStep === 2
                  ? '畫出平行新預算線的紅虛線貼回 U1，因為 L 型沒有平滑斜率，它依然卡在同一個折點 a！所以「替代效果 SE = 0」！'
                  : '實質購買力上升使組合直接沿著比例線從 a 跳到 c：完全互補品的價格總效果完全等於所得效果（TE = IE，SE = 0）！'}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

// ============================================================================
// Ch.5 Lab: Short-Run Cost Curves (TFC slider proves MC/AVC invariant!)
// ============================================================================
const Ch5Lab: React.FC = () => {
  const [tfc, setTfc] = useState(256);
  const [qInspect, setQInspect] = useState(6);

  const series = useMemo(() => generateCostSeries(tfc), [tfc]);
  const minAtc = useMemo(() => findMinAtcPoint(tfc), [tfc]);
  const cur = useMemo(() => evaluateCostAt(qInspect, tfc), [qInspect, tfc]);

  const W = 460;
  const H = 310;
  const pad = { l: 48, r: 22, t: 20, b: 38 };
  const sx = (q: number) => pad.l + (q / 11) * (W - pad.l - pad.r);
  const sy = (c: number) => H - pad.b - (Math.min(c, 130) / 130) * (H - pad.t - pad.b);

  const makePath = (getter: (p: typeof series[number]) => number) =>
    series
      .filter((p) => getter(p) <= 130)
      .map((p, i) => `${i === 0 ? 'M' : 'L'} ${sx(p.q).toFixed(1)} ${sy(getter(p)).toFixed(1)}`)
      .join(' ');

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 rounded-2xl border border-slate-200 bg-white p-5">
      <div className="lg:col-span-7">
        <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto bg-slate-50/50 rounded-xl border border-slate-100">
          {[30, 60, 90, 120].map((v) => (
            <g key={v}>
              <line x1={pad.l} y1={sy(v)} x2={W - pad.r} y2={sy(v)} stroke="#e2e8f0" strokeDasharray="3 3" />
              <text x={pad.l - 6} y={sy(v) + 4} textAnchor="end" className="text-[10px] fill-slate-400">{v}</text>
            </g>
          ))}
          <line x1={pad.l} y1={pad.t} x2={pad.l} y2={H - pad.b} stroke="#334155" strokeWidth="2" />
          <line x1={pad.l} y1={H - pad.b} x2={W - pad.r} y2={H - pad.b} stroke="#334155" strokeWidth="2" />
          <text x={W - pad.r} y={H - 10} textAnchor="end" className="text-xs fill-slate-600 font-semibold">產量 Q</text>
          <text x={10} y={pad.t + 10} className="text-xs fill-slate-600 font-semibold">成本 ($)</text>

          {/* Curves */}
          <path d={makePath((p) => p.afc)} fill="none" stroke="#94a3b8" strokeWidth="1.8" strokeDasharray="4 3" />
          <path d={makePath((p) => p.avc)} fill="none" stroke="#0d9488" strokeWidth="2.4" />
          <path d={makePath((p) => p.atc)} fill="none" stroke="#4f46e5" strokeWidth="2.6" />
          <path d={makePath((p) => p.mc)} fill="none" stroke="#dc2626" strokeWidth="2.6" />

          {/* Key intersections */}
          <circle cx={sx(6)} cy={sy(24)} r="4.5" fill="#0d9488" stroke="#fff" strokeWidth="1.5" />
          <text x={sx(6) + 6} y={sy(24) + 14} className="text-[10px] font-bold fill-teal-800">min AVC (6, 24)</text>

          {minAtc.atc <= 128 && (
            <>
              <circle cx={sx(minAtc.q)} cy={sy(minAtc.atc)} r="4.5" fill="#4f46e5" stroke="#fff" strokeWidth="1.5" />
              <text x={sx(minAtc.q) - 4} y={sy(minAtc.atc) - 9} textAnchor="end" className="text-[10px] font-bold fill-indigo-800">
                min ATC ({minAtc.q.toFixed(1)}, {minAtc.atc.toFixed(0)})
              </text>
            </>
          )}

          {/* Inspect vertical line */}
          <line x1={sx(qInspect)} y1={pad.t} x2={sx(qInspect)} y2={H - pad.b} stroke="#f59e0b" strokeWidth="1.5" strokeDasharray="4 2" />
          <text x={sx(qInspect)} y={H - pad.b + 14} textAnchor="middle" className="text-[11px] font-bold fill-amber-700">
            Q={qInspect}
          </text>

          {/* Legend */}
          <g transform="translate(310, 26)" className="text-[11px] font-semibold">
            <text x="0" y="0" fill="#dc2626">— MC (邊際成本)</text>
            <text x="0" y="16" fill="#4f46e5">— ATC (平均總成本)</text>
            <text x="0" y="32" fill="#0d9488">— AVC (平均變動)</text>
            <text x="0" y="48" fill="#64748b">-- AFC (平均固定)</text>
          </g>
        </svg>
      </div>

      <div className="lg:col-span-5 flex flex-col justify-between space-y-4">
        <div className="space-y-4">
          <div>
            <div className="flex justify-between text-sm font-medium mb-1">
              <span>固定成本 TFC（如資本租金 / 利率）</span>
              <span className="text-indigo-700 font-bold">${tfc}</span>
            </div>
            <input type="range" min={64} max={320} step={16} value={tfc} onChange={(e) => setTfc(Number(e.target.value))} className="w-full accent-indigo-600" />
            <p className="text-xs text-slate-500 mt-1">
              拖曳觀察 Ch.5 問答題 #7：TFC 改變時，紅線 MC 與綠線 AVC 紋絲不動，只有 AFC 與 ATC 上下移動！
            </p>
          </div>
          <div>
            <div className="flex justify-between text-sm font-medium mb-1">
              <span>觀察產量 Q</span>
              <span className="text-amber-700 font-bold">{qInspect} 單位</span>
            </div>
            <input type="range" min={1} max={10} step={0.5} value={qInspect} onChange={(e) => setQInspect(Number(e.target.value))} className="w-full accent-amber-600" />
          </div>
        </div>

        <div className="rounded-xl bg-slate-50 border border-slate-200 p-4 text-sm space-y-1.5">
          <div className="font-bold text-slate-900">在 Q = {qInspect} 時的即時數值</div>
          <div className="grid grid-cols-2 gap-1.5 text-xs">
            <div>MC = <strong className="text-red-600">${cur.mc.toFixed(1)}</strong></div>
            <div>ATC = <strong className="text-indigo-700">${cur.atc.toFixed(1)}</strong></div>
            <div>AVC = <strong className="text-teal-700">${cur.avc.toFixed(1)}</strong></div>
            <div>AFC = <strong className="text-slate-600">${cur.afc.toFixed(1)}</strong></div>
          </div>
          <div className="pt-1.5 text-xs text-slate-700">
            判斷：{cur.mc < cur.atc ? 'MC < ATC → 平均總成本正在下降！' : cur.mc > cur.atc ? 'MC > ATC → 平均總成本正在上升！' : 'MC = ATC → 剛好在 ATC 最低點！'}
          </div>
        </div>
      </div>
    </div>
  );
};

// ============================================================================
// Ch.6 Lab: Perfectly Competitive Firm Price Slider
// ============================================================================
const Ch6Lab: React.FC = () => {
  const [price, setPrice] = useState(80);
  const series = useMemo(() => generateCostSeries(256), []);
  const dec = useMemo(() => computeCompetitiveDecision(price), [price]);

  const W = 460;
  const H = 310;
  const pad = { l: 48, r: 22, t: 20, b: 38 };
  const sx = (q: number) => pad.l + (q / 11) * (W - pad.l - pad.r);
  const sy = (c: number) => H - pad.b - (Math.min(c, 130) / 130) * (H - pad.t - pad.b);

  const makePath = (getter: (p: typeof series[number]) => number) =>
    series
      .filter((p) => getter(p) <= 130)
      .map((p, i) => `${i === 0 ? 'M' : 'L'} ${sx(p.q).toFixed(1)} ${sy(getter(p)).toFixed(1)}`)
      .join(' ');

  const badgeStyles: Record<typeof dec.status, string> = {
    profit: 'bg-emerald-50 border-emerald-200 text-emerald-900',
    breakeven: 'bg-blue-50 border-blue-200 text-blue-900',
    loss_operate: 'bg-amber-50 border-amber-200 text-amber-900',
    shutdown: 'bg-rose-50 border-rose-200 text-rose-900',
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 rounded-2xl border border-slate-200 bg-white p-5">
      <div className="lg:col-span-7">
        <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto bg-slate-50/50 rounded-xl border border-slate-100">
          <line x1={pad.l} y1={pad.t} x2={pad.l} y2={H - pad.b} stroke="#334155" strokeWidth="2" />
          <line x1={pad.l} y1={H - pad.b} x2={W - pad.r} y2={H - pad.b} stroke="#334155" strokeWidth="2" />

          {/* Profit / Loss Rectangle */}
          {dec.qStar > 0 && (
            <rect
              x={sx(0)}
              y={sy(Math.max(dec.price, dec.atcAtQ))}
              width={sx(dec.qStar) - sx(0)}
              height={Math.abs(sy(dec.price) - sy(dec.atcAtQ))}
              fill={dec.profit >= 0 ? 'rgba(16, 185, 129, 0.22)' : 'rgba(244, 63, 94, 0.22)'}
            />
          )}

          {/* Cost Curves */}
          <path d={makePath((p) => p.avc)} fill="none" stroke="#0d9488" strokeWidth="2.2" />
          <path d={makePath((p) => p.atc)} fill="none" stroke="#4f46e5" strokeWidth="2.4" />
          <path d={makePath((p) => p.mc)} fill="none" stroke="#dc2626" strokeWidth="2.6" />

          {/* Horizontal Market Price P = MR */}
          <line x1={pad.l} y1={sy(price)} x2={W - pad.r} y2={sy(price)} stroke="#0f172a" strokeWidth="2" strokeDasharray="6 3" />
          <text x={W - pad.r - 4} y={sy(price) - 6} textAnchor="end" className="text-xs font-bold fill-slate-900">
            P = MR = ${price}
          </text>

          {/* Optimal Q* */}
          {dec.qStar > 0 && (
            <g>
              <line x1={sx(dec.qStar)} y1={sy(price)} x2={sx(dec.qStar)} y2={H - pad.b} stroke="#0f172a" strokeDasharray="3 3" />
              <circle cx={sx(dec.qStar)} cy={sy(price)} r="5.5" fill="#0f172a" stroke="#fff" strokeWidth="2" />
              <text x={sx(dec.qStar)} y={H - pad.b + 15} textAnchor="middle" className="text-[11px] font-bold fill-slate-900">
                Q*={dec.qStar.toFixed(1)}
              </text>
            </g>
          )}
        </svg>
      </div>

      <div className="lg:col-span-5 flex flex-col justify-between space-y-4">
        <div>
          <div className="flex justify-between text-sm font-medium mb-1">
            <span>市場價格 P（完全競爭水平需求線）</span>
            <span className="text-indigo-700 font-bold">${price}</span>
          </div>
          <input type="range" min={14} max={108} step={1} value={price} onChange={(e) => setPrice(Number(e.target.value))} className="w-full accent-indigo-600" />
          <div className="flex justify-between text-[11px] text-slate-500 mt-1">
            <span>歇業點 $24</span>
            <span>損益兩平 $60</span>
            <span>高利潤 $108</span>
          </div>
        </div>

        <div className={`rounded-xl border p-4 text-sm space-y-2 ${badgeStyles[dec.status]}`}>
          <div className="font-bold">{dec.statusLabel}</div>
          <p className="text-xs leading-relaxed opacity-90">{dec.explanation}</p>
          <div className="grid grid-cols-2 gap-1.5 pt-2 border-t border-current/15 text-xs">
            <div>最適產量 Q*：<strong>{dec.qStar.toFixed(2)}</strong></div>
            <div>經濟利潤：<strong>{dec.profit >= 0 ? `+$${dec.profit.toFixed(1)}` : `-$${Math.abs(dec.profit).toFixed(1)}`}</strong></div>
          </div>
        </div>
      </div>
    </div>
  );
};

export const StepLab: React.FC<StepLabProps> = ({
  chapterId,
  isCompleted,
  onCompleteAndNext,
}) => {
  return (
    <div className="space-y-6">
      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
        <div className="flex items-center gap-2 text-indigo-700 font-semibold text-sm mb-1">
          <Sliders className="w-4 h-4" />
          <span>Step 2 · 互動經濟圖形實驗室</span>
        </div>
        <p className="text-sm text-slate-600">
          動手拖曳滑桿或切換步驟，把抽象公式變成直覺圖像，考作圖題就能秒畫出來！
        </p>
      </div>

      {chapterId === 'ch4' && <Ch4Lab />}
      {chapterId === 'ch5' && <Ch5Lab />}
      {chapterId === 'ch6' && <Ch6Lab />}

      <div className="flex justify-end">
        <button
          onClick={onCompleteAndNext}
          className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white shadow-xs hover:bg-indigo-700 transition cursor-pointer"
        >
          {isCompleted ? (
            <>
              <CheckCircle2 className="w-4 h-4" />
              <span>已完成實驗，前往 Step 3 官方習題闖關</span>
            </>
          ) : (
            <>
              <span>標記實驗完成，前往 Step 3 官方習題闖關</span>
              <ArrowRight className="w-4 h-4" />
            </>
          )}
        </button>
      </div>
    </div>
  );
};
