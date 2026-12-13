import { useState, useEffect, useCallback } from 'react';
import type { ChapterId, ProgressState, StepKey } from '../types/econ';

const STORAGE_KEY = 'ndhu-econ-micro-review-v1';

const DEFAULT_PROGRESS: ProgressState = {
  schemaVersion: 1,
  completedSteps: {},
  answeredQuizzes: {},
  mistakeIds: [],
};

function loadProgress(): ProgressState {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_PROGRESS;
    const parsed = JSON.parse(raw) as Partial<ProgressState>;
    if (parsed.schemaVersion !== 1) return DEFAULT_PROGRESS;
    return {
      schemaVersion: 1,
      completedSteps:
        parsed.completedSteps && typeof parsed.completedSteps === 'object'
          ? parsed.completedSteps
          : {},
      answeredQuizzes:
        parsed.answeredQuizzes && typeof parsed.answeredQuizzes === 'object'
          ? parsed.answeredQuizzes
          : {},
      mistakeIds: Array.isArray(parsed.mistakeIds)
        ? parsed.mistakeIds.filter((x): x is string => typeof x === 'string')
        : [],
    };
  } catch {
    return DEFAULT_PROGRESS;
  }
}

export function useProgress() {
  const [progress, setProgress] = useState<ProgressState>(loadProgress);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch {
      // Gracefully ignore storage quota / private-mode restrictions
    }
  }, [progress]);

  const markStepComplete = useCallback((chapterId: ChapterId, step: StepKey, done = true) => {
    const key = `${chapterId}:${step}`;
    setProgress((prev) => ({
      ...prev,
      completedSteps: { ...prev.completedSteps, [key]: done },
    }));
  }, []);

  const recordQuizAnswer = useCallback(
    (questionId: string, selectedIndex: number, correct: boolean) => {
      setProgress((prev) => {
        const nextMistakes = new Set(prev.mistakeIds);
        if (!correct) {
          nextMistakes.add(questionId);
        }
        return {
          ...prev,
          answeredQuizzes: {
            ...prev.answeredQuizzes,
            [questionId]: { selectedIndex, correct },
          },
          mistakeIds: Array.from(nextMistakes),
        };
      });
    },
    []
  );

  const removeMistake = useCallback((questionId: string) => {
    setProgress((prev) => ({
      ...prev,
      mistakeIds: prev.mistakeIds.filter((id) => id !== questionId),
    }));
  }, []);

  const resetAllProgress = useCallback(() => {
    setProgress(DEFAULT_PROGRESS);
  }, []);

  return {
    progress,
    markStepComplete,
    recordQuizAnswer,
    removeMistake,
    resetAllProgress,
  };
}
