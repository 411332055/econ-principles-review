import React, { useState, useMemo } from 'react';
import {
  BookOpen,
  Sliders,
  HelpCircle,
  PenTool,
  BookmarkCheck,
  FileText,
  CheckCircle2,
  CalendarClock,
  GraduationCap,
  RotateCcw,
  Crosshair,
} from 'lucide-react';
import type { ChapterId, StepKey } from './types/econ';
import { CHAPTERS, getChapter } from './data/chapters';
import { useProgress } from './hooks/useProgress';
import { StepConcept } from './components/StepConcept';
import { StepLab } from './components/StepLab';
import { StepQuiz } from './components/StepQuiz';
import { StepWorked } from './components/StepWorked';
import { MistakeBook } from './components/MistakeBook';
import { CheatSheetView } from './components/CheatSheetView';
import { KeywordRadar } from './components/KeywordRadar';

type ViewMode = ChapterId | 'mistakes' | 'cheatsheet' | 'radar';

const STEPS: { key: StepKey; label: string; short: string; icon: React.ReactNode }[] = [
  { key: 'concept', label: '1. 核心觀念', short: '觀念', icon: <BookOpen className="w-4 h-4" /> },
  { key: 'lab', label: '2. 圖形實驗', short: '圖形', icon: <Sliders className="w-4 h-4" /> },
  { key: 'quiz', label: '3. 習題闖關', short: '習題', icon: <HelpCircle className="w-4 h-4" /> },
  { key: 'worked', label: '4. 計算作圖', short: '計算', icon: <PenTool className="w-4 h-4" /> },
];

function getFinalExamCountdown(): string {
  // Compute day difference in Asia/Taipei (UTC+8)
  const now = new Date();
  const taipeiNow = new Date(now.getTime() + 8 * 60 * 60 * 1000);
  const todayUtc = Date.UTC(
    taipeiNow.getUTCFullYear(),
    taipeiNow.getUTCMonth(),
    taipeiNow.getUTCDate()
  );
  const examUtc = Date.UTC(2026, 11, 31); // 2026-12-31
  const diffDays = Math.round((examUtc - todayUtc) / (24 * 60 * 60 * 1000));
  if (diffDays > 0) return `距離 12/31 期末考還有 ${diffDays} 天`;
  if (diffDays === 0) return '今天就是 12/31 期末考，加油！';
  return '115-1 期末考已結束（複習存檔模式）';
}

export function App() {
  const [view, setView] = useState<ViewMode>('ch4');
  const [activeStep, setActiveStep] = useState<StepKey>('concept');
  const {
    progress,
    markStepComplete,
    recordQuizAnswer,
    removeMistake,
    resetAllProgress,
  } = useProgress();

  const totalSteps = CHAPTERS.length * STEPS.length;
  const completedCount = useMemo(() => {
    let n = 0;
    for (const ch of CHAPTERS) {
      for (const st of STEPS) {
        if (progress.completedSteps[`${ch.id}:${st.key}`]) n++;
      }
    }
    return n;
  }, [progress.completedSteps]);

  const progressPct = Math.round((completedCount / totalSteps) * 100);
  const countdownText = useMemo(() => getFinalExamCountdown(), []);

  const isChapterView = view === 'ch4' || view === 'ch5' || view === 'ch6';
  const currentChapter = isChapterView ? getChapter(view) : null;

  const selectChapter = (id: ChapterId) => {
    setView(id);
    setActiveStep('concept');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const advanceStep = (chapterId: ChapterId, current: StepKey, next?: StepKey) => {
    markStepComplete(chapterId, current, true);
    if (next) {
      setActiveStep(next);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      {/* Top Header */}
      <header className="sticky top-0 z-20 border-b border-slate-200/80 bg-white/90 backdrop-blur-md">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-9 h-9 rounded-xl bg-indigo-600 text-white flex items-center justify-center shrink-0 shadow-xs">
              <GraduationCap className="w-5 h-5" />
            </div>
            <div className="truncate">
              <h1 className="text-sm sm:text-base font-bold text-slate-900 truncate">
                經濟學原理（個體篇）期末循序複習
              </h1>
              <p className="text-xs text-slate-500 truncate">
                東華 115-1 · 林中亮老師 · Mankiw Principles of Economics
              </p>
            </div>
          </div>

          <div className="hidden md:flex items-center gap-3 shrink-0">
            <div className="inline-flex items-center gap-1.5 rounded-full bg-amber-50 border border-amber-200 px-3.5 py-1.5 text-xs font-semibold text-amber-900">
              <CalendarClock className="w-3.5 h-3.5 text-amber-600" />
              <span>{countdownText}</span>
            </div>
            <div className="flex items-center gap-2 text-xs font-semibold text-slate-600">
              <span>總進度 {progressPct}%</span>
              <div className="w-24 h-2 rounded-full bg-slate-200 overflow-hidden">
                <div
                  className="h-full bg-indigo-600 transition-all duration-300"
                  style={{ width: `${progressPct}%` }}
                />
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content Layout */}
      <div className="max-w-6xl w-full mx-auto px-4 sm:px-6 py-6 flex-1 grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Sidebar Navigation */}
        <aside className="lg:col-span-3 space-y-4">
          <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs space-y-2">
            <div className="text-xs font-bold uppercase tracking-wider text-slate-400 px-2 pb-1">
              期末循序主路線
            </div>
            {CHAPTERS.map((ch) => {
              const chDone = STEPS.filter(
                (st) => progress.completedSteps[`${ch.id}:${st.key}`]
              ).length;
              const isSelected = view === ch.id;
              return (
                <button
                  key={ch.id}
                  onClick={() => selectChapter(ch.id)}
                  className={`w-full text-left rounded-xl px-3.5 py-3 transition cursor-pointer border ${
                    isSelected
                      ? 'bg-indigo-50 border-indigo-300 text-indigo-950'
                      : 'bg-white border-transparent hover:bg-slate-50 text-slate-700'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-bold text-sm">
                      {ch.code} {ch.title}
                    </span>
                    <span className="text-[11px] font-semibold text-slate-500">
                      {chDone}/4
                    </span>
                  </div>
                  <div className="flex items-center justify-between mt-1">
                    <span className="text-[11px] text-slate-500">{ch.mankiwRef}</span>
                    <span className="text-[10px] font-semibold px-1.5 py-0.5 rounded bg-amber-100/80 text-amber-900">
                      {ch.badge}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs space-y-2">
            <div className="text-xs font-bold uppercase tracking-wider text-slate-400 px-2 pb-1">
              考前衝刺工具
            </div>
            <button
              onClick={() => setView('radar')}
              className={`w-full flex items-center gap-2 rounded-xl px-3.5 py-2.5 text-sm font-semibold transition cursor-pointer border ${
                view === 'radar'
                  ? 'bg-teal-50 border-teal-300 text-teal-900'
                  : 'border-transparent hover:bg-slate-50 text-slate-700'
              }`}
            >
              <Crosshair className="w-4 h-4 text-teal-600" />
              英文題型秒殺雷達
            </button>
            <button
              onClick={() => setView('mistakes')}
              className={`w-full flex items-center justify-between rounded-xl px-3.5 py-2.5 text-sm font-semibold transition cursor-pointer border ${
                view === 'mistakes'
                  ? 'bg-rose-50 border-rose-300 text-rose-900'
                  : 'border-transparent hover:bg-slate-50 text-slate-700'
              }`}
            >
              <span className="inline-flex items-center gap-2">
                <BookmarkCheck className="w-4 h-4 text-rose-600" />
                考前錯題本
              </span>
              {progress.mistakeIds.length > 0 && (
                <span className="rounded-full bg-rose-600 text-white text-xs px-2 py-0.5 font-bold">
                  {progress.mistakeIds.length}
                </span>
              )}
            </button>

            <button
              onClick={() => setView('cheatsheet')}
              className={`w-full flex items-center gap-2 rounded-xl px-3.5 py-2.5 text-sm font-semibold transition cursor-pointer border ${
                view === 'cheatsheet'
                  ? 'bg-indigo-50 border-indigo-300 text-indigo-900'
                  : 'border-transparent hover:bg-slate-50 text-slate-700'
              }`}
            >
              <FileText className="w-4 h-4 text-indigo-600" />
              Ch.1–3 期中公式速查
            </button>
          </div>

          <button
            onClick={() => {
              if (window.confirm('確定要清除所有複習進度與錯題本嗎？')) {
                resetAllProgress();
              }
            }}
            className="w-full inline-flex items-center justify-center gap-1.5 text-xs text-slate-400 hover:text-slate-600 py-2 cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            重置本機複習紀錄
          </button>
        </aside>

        {/* Main Workspace */}
        <main className="lg:col-span-9 space-y-6">
          {currentChapter ? (
            <>
              {/* Chapter Hero + Stepper */}
              <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs space-y-5">
                <div>
                  <div className="flex flex-wrap items-center gap-2 mb-1">
                    <span className="text-xs font-bold text-indigo-700 bg-indigo-50 px-2.5 py-0.5 rounded-full">
                      {currentChapter.code} · {currentChapter.mankiwRef}
                    </span>
                    <span className="text-xs font-semibold text-amber-800 bg-amber-50 px-2.5 py-0.5 rounded-full">
                      {currentChapter.badge}
                    </span>
                  </div>
                  <h2 className="text-2xl font-bold text-slate-900">
                    {currentChapter.title}
                  </h2>
                  <p className="text-sm text-slate-500 mt-0.5">
                    {currentChapter.enTitle}
                  </p>
                </div>

                {/* 4-Step Progressive Stepper */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                  {STEPS.map((st) => {
                    const done = !!progress.completedSteps[`${currentChapter.id}:${st.key}`];
                    const active = activeStep === st.key;
                    return (
                      <button
                        key={st.key}
                        onClick={() => setActiveStep(st.key)}
                        className={`flex items-center justify-between gap-2 rounded-xl border px-3.5 py-2.5 text-xs sm:text-sm font-semibold transition cursor-pointer ${
                          active
                            ? 'bg-indigo-600 border-indigo-600 text-white shadow-xs'
                            : done
                            ? 'bg-emerald-50 border-emerald-200 text-emerald-900 hover:bg-emerald-100/70'
                            : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
                        }`}
                      >
                        <span className="inline-flex items-center gap-1.5 truncate">
                          {st.icon}
                          <span className="truncate">{st.label}</span>
                        </span>
                        {done && (
                          <CheckCircle2
                            className={`w-4 h-4 shrink-0 ${
                              active ? 'text-white' : 'text-emerald-600'
                            }`}
                          />
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Active Step Body */}
              {activeStep === 'concept' && (
                <StepConcept
                  key={currentChapter.id}
                  chapter={currentChapter}
                  isCompleted={!!progress.completedSteps[`${currentChapter.id}:concept`]}
                  onCompleteAndNext={() => advanceStep(currentChapter.id, 'concept', 'lab')}
                />
              )}
              {activeStep === 'lab' && (
                <StepLab
                  chapterId={currentChapter.id}
                  isCompleted={!!progress.completedSteps[`${currentChapter.id}:lab`]}
                  onCompleteAndNext={() => advanceStep(currentChapter.id, 'lab', 'quiz')}
                />
              )}
              {activeStep === 'quiz' && (
                <StepQuiz
                  chapter={currentChapter}
                  progress={progress}
                  isCompleted={!!progress.completedSteps[`${currentChapter.id}:quiz`]}
                  onAnswer={recordQuizAnswer}
                  onCompleteAndNext={() => advanceStep(currentChapter.id, 'quiz', 'worked')}
                />
              )}
              {activeStep === 'worked' && (
                <StepWorked
                  chapter={currentChapter}
                  isCompleted={!!progress.completedSteps[`${currentChapter.id}:worked`]}
                  onComplete={() => advanceStep(currentChapter.id, 'worked')}
                />
              )}
            </>
          ) : view === 'radar' ? (
            <KeywordRadar />
          ) : view === 'mistakes' ? (
            <MistakeBook
              mistakeIds={progress.mistakeIds}
              onRemoveMistake={removeMistake}
            />
          ) : (
            <CheatSheetView />
          )}
        </main>
      </div>
    </div>
  );
}

export default App;
