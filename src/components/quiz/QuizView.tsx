import { useEffect, useMemo } from 'react';
import { useAppConfig } from '../../context/AppConfigContext';
import { useAppInput } from '../../context/AppInputContext';
import { codeToVimKey } from '../../lib/keyMap';
import { useQuizMode } from '../../hooks/useQuizMode';
import type { KeyVisualState, SequenceResult } from '../../data/types';
import { KeyboardLayout } from '../keyboard/KeyboardLayout';
import { QuizQuestion } from './QuizQuestion';
import { QuizResults } from './QuizResults';
import { QuizSetup } from './QuizSetup';
import { Timer } from './Timer';

interface QuizViewProps {
  result: SequenceResult | null;
}

export function QuizView({ result }: QuizViewProps) {
  const { dispatch: appDispatch } = useAppConfig();
  const { state: inputState } = useAppInput();
  const {
    state,
    currentQuestion,
    startQuiz,
    updateConfig,
    submitResult,
    endQuiz,
    restartMissed,
    score,
  } = useQuizMode();

  useEffect(() => {
    if (state.isActive && currentQuestion) {
      appDispatch({ type: 'SET_MODE', mode: currentQuestion.mode });
    }
  }, [appDispatch, currentQuestion, state.isActive]);

  useEffect(() => {
    submitResult(result);
  }, [result, submitResult]);

  const getKeyState = useMemo(() => {
    return (keyCode: string): KeyVisualState => {
      const isActive = inputState.activeKeys.has(keyCode);
      const vimKey = codeToVimKey(keyCode, { shiftKey: false, ctrlKey: false, altKey: false });
      const expectedSet = new Set(currentQuestion?.acceptedAnswers ?? []);

      return {
        isActive,
        hasBinding: true,
        highlightColor: '#38bdf8',
        glowEffect: expectedSet.has(vimKey),
      };
    };
  }, [currentQuestion?.acceptedAnswers, inputState.activeKeys]);

  if (!state.isActive && state.answers.length > 0) {
    return (
      <div className="space-y-3">
        <QuizSetup config={state.config} onChange={updateConfig} onStart={startQuiz} />
        <QuizResults answers={state.answers} questions={state.questions} score={score} onRetryMissed={restartMissed} />
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {!state.isActive ? (
        <QuizSetup config={state.config} onChange={updateConfig} onStart={startQuiz} />
      ) : (
        <>
          <div className="flex items-center justify-between">
            <Timer seconds={state.timeRemaining} />
            <button type="button" onClick={endQuiz} className="rounded border border-slate-600 px-2 py-1 text-xs text-slate-200">End</button>
          </div>
          {currentQuestion && <QuizQuestion question={currentQuestion} index={state.currentIndex} total={state.questions.length} />}
          <KeyboardLayout getKeyState={getKeyState} />
        </>
      )}
    </div>
  );
}
