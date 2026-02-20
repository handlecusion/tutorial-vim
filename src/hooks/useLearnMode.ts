import { useCallback, useEffect, useMemo } from 'react';
import { useLearn } from '../context/LearnContext';
import { quizQuestions } from '../data/quiz-questions';
import type { Difficulty, SequenceResult, VimMode } from '../data/types';

function normalize(input: string): string {
  return input.toLowerCase().replace(/\s+/g, '');
}

function extractAnswer(result: SequenceResult): string | null {
  if (result.status === 'complete') return result.action.keys;
  if (result.status === 'mode-switch') return result.buffer.join('');
  return null;
}

export function useLearnMode() {
  const { state, dispatch } = useLearn();

  const candidates = useMemo(() => {
    return quizQuestions.filter((q) => {
      const difficultyMatch = state.difficulty === 'advanced'
        ? true
        : state.difficulty === 'intermediate'
          ? q.difficulty !== 'advanced'
          : q.difficulty === 'beginner';

      const categoryMatch = state.categoryFilter === 'all' || q.category === state.categoryFilter;
      const modeMatch = q.mode === state.currentMode;

      return difficultyMatch && categoryMatch && modeMatch;
    });
  }, [state.categoryFilter, state.currentMode, state.difficulty]);

  const nextPrompt = useCallback(() => {
    if (candidates.length === 0) return;
    const selected = candidates[Math.floor(Math.random() * candidates.length)];
    dispatch({ type: 'SET_PROMPT', prompt: selected.prompt, expectedKey: selected.acceptedAnswers[0] });
  }, [candidates, dispatch]);

  useEffect(() => {
    if (!state.currentPrompt) {
      nextPrompt();
    }
  }, [state.currentPrompt, nextPrompt]);

  const setDifficulty = useCallback((difficulty: Difficulty) => {
    dispatch({ type: 'SET_DIFFICULTY', difficulty });
  }, [dispatch]);

  const setMode = useCallback((mode: VimMode) => {
    dispatch({ type: 'SET_MODE', mode });
  }, [dispatch]);

  const submitResult = useCallback((result: SequenceResult | null) => {
    if (!result) return;
    const userAnswer = extractAnswer(result);
    if (!userAnswer || !state.currentExpectedKey) return;

    const expected = normalize(state.currentExpectedKey);
    const actual = normalize(userAnswer);

    if (actual === expected || actual.startsWith(expected)) {
      dispatch({ type: 'RECORD_CORRECT' });
      setTimeout(() => nextPrompt(), 200);
      return;
    }

    dispatch({ type: 'RECORD_INCORRECT', feedback: `Expected: ${state.currentExpectedKey}` });
    setTimeout(() => nextPrompt(), 300);
  }, [dispatch, nextPrompt, state.currentExpectedKey]);

  const showHint = useCallback(() => {
    if (!state.currentExpectedKey) return;
    dispatch({ type: 'SHOW_HINT', hint: `Hint: ${state.currentExpectedKey}` });
  }, [dispatch, state.currentExpectedKey]);

  return {
    state,
    nextPrompt,
    setDifficulty,
    setMode,
    submitResult,
    showHint,
  };
}
