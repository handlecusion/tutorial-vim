import { useCallback, useEffect, useMemo } from 'react';
import { useQuiz } from '../context/QuizContext';
import { quizQuestions } from '../data/quiz-questions';
import type { QuizConfig, SequenceResult } from '../data/types';

function normalize(input: string): string {
  return input.toLowerCase().replace(/\s+/g, '');
}

function extractAnswer(result: SequenceResult): string | null {
  if (result.status === 'complete') return result.action.keys;
  if (result.status === 'mode-switch') return result.buffer.join('');
  return null;
}

export function useQuizMode() {
  const { state, dispatch } = useQuiz();
  const config = state.config;

  useEffect(() => {
    if (!state.isActive) return;
    const timer = setInterval(() => dispatch({ type: 'TICK_TIMER' }), 1000);
    return () => clearInterval(timer);
  }, [dispatch, state.isActive]);

  const currentQuestion = useMemo(
    () => state.questions[state.currentIndex] ?? null,
    [state.currentIndex, state.questions],
  );

  const startQuiz = useCallback(() => {
    const filtered = quizQuestions.filter((q) => {
      const modeOk = config.modeFilter === 'all' || q.mode === config.modeFilter;
      const categoryOk = config.categoryFilter === 'all' || q.category === config.categoryFilter;
      const difficultyOk = config.difficulty === 'all' || q.difficulty === config.difficulty;
      return modeOk && categoryOk && difficultyOk;
    });

    const shuffled = [...filtered].sort(() => Math.random() - 0.5);
    const selected = shuffled.slice(0, config.questionCount);
    dispatch({ type: 'START_QUIZ', questions: selected, config });
  }, [config, dispatch]);

  const updateConfig = useCallback((patch: Partial<QuizConfig>) => {
    dispatch({ type: 'UPDATE_CONFIG', config: patch });
  }, [dispatch]);

  const submitResult = useCallback((result: SequenceResult | null) => {
    if (!state.isActive || !currentQuestion || !result) return;
    const raw = extractAnswer(result);
    if (!raw) return;

    const answer = normalize(raw);
    const correct = currentQuestion.acceptedAnswers.some((a) => {
      const expected = normalize(a);
      return answer === expected || answer.startsWith(expected);
    });

    dispatch({
      type: 'SUBMIT_ANSWER',
      answer: {
        questionId: currentQuestion.id,
        userAnswer: raw,
        correct,
      },
    });
    dispatch({ type: 'NEXT_QUESTION' });
  }, [currentQuestion, dispatch, state.isActive]);

  const endQuiz = useCallback(() => dispatch({ type: 'END_QUIZ' }), [dispatch]);

  const restartMissed = useCallback(() => {
    const missedIds = new Set(state.answers.filter((a) => !a.correct).map((a) => a.questionId));
    const missed = state.questions.filter((q) => missedIds.has(q.id));
    if (missed.length === 0) return;
    dispatch({
      type: 'START_QUIZ',
      questions: missed,
      config: { ...config, questionCount: missed.length },
    });
  }, [config, dispatch, state.answers, state.questions]);

  const score = useMemo(() => {
    const correct = state.answers.filter((a) => a.correct).length;
    const total = state.answers.length;
    return {
      correct,
      total,
      percent: total === 0 ? 0 : Math.round((correct / total) * 100),
    };
  }, [state.answers]);

  return {
    state,
    currentQuestion,
    startQuiz,
    updateConfig,
    submitResult,
    endQuiz,
    restartMissed,
    score,
  };
}
