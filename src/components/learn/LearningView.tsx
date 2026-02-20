import { useEffect, useMemo } from 'react';
import { useAppConfig } from '../../context/AppConfigContext';
import { useAppInput } from '../../context/AppInputContext';
import { codeToVimKey, vimKeyToCode } from '../../lib/keyMap';
import type { KeyVisualState, SequenceResult, VimMode } from '../../data/types';
import { KeyboardLayout } from '../keyboard/KeyboardLayout';
import { DifficultySelector } from './DifficultySelector';
import { FeedbackOverlay } from './FeedbackOverlay';
import { PromptCard } from './PromptCard';
import { ScoreBoard } from './ScoreBoard';
import { useLearnMode } from '../../hooks/useLearnMode';

const MODE_OPTIONS: VimMode[] = ['normal', 'insert', 'visual', 'command'];

interface LearningViewProps {
  result: SequenceResult | null;
}

export function LearningView({ result }: LearningViewProps) {
  const { state: appState, dispatch: appDispatch } = useAppConfig();
  const { state: inputState } = useAppInput();
  const { state, setDifficulty, setMode, nextPrompt, showHint, submitResult } = useLearnMode();

  useEffect(() => {
    if (appState.currentMode !== state.currentMode) {
      appDispatch({ type: 'SET_MODE', mode: state.currentMode });
    }
  }, [appDispatch, appState.currentMode, state.currentMode]);

  useEffect(() => {
    submitResult(result);
  }, [result, submitResult]);

  const hintCode = state.currentExpectedKey ? vimKeyToCode(state.currentExpectedKey) : null;

  const getKeyState = useMemo(() => {
    return (keyCode: string): KeyVisualState => {
      const isActive = inputState.activeKeys.has(keyCode);
      const vimKey = codeToVimKey(keyCode, { shiftKey: false, ctrlKey: false, altKey: false });

      return {
        isActive,
        hasBinding: true,
        highlightColor: 'var(--mode-normal)',
        glowEffect: hintCode === keyCode && state.feedbackType === 'hint',
        categoryColor: vimKey === state.currentExpectedKey ? 'var(--mode-normal)' : undefined,
      };
    };
  }, [hintCode, inputState.activeKeys, state.currentExpectedKey, state.feedbackType]);

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center gap-3">
        <DifficultySelector difficulty={state.difficulty} onChange={setDifficulty} />
        <div className="flex items-center gap-2 text-sm">
          <span className="text-slate-300">Mode</span>
          <select
            value={state.currentMode}
            onChange={(e) => setMode(e.target.value as VimMode)}
            className="rounded border border-slate-700 bg-slate-900 px-2 py-1 text-slate-100"
          >
            {MODE_OPTIONS.map((mode) => <option key={mode} value={mode}>{mode}</option>)}
          </select>
        </div>
      </div>

      <PromptCard prompt={state.currentPrompt} mode={state.currentMode} onSkip={nextPrompt} onHint={showHint} />
      <FeedbackOverlay message={state.feedbackMessage} type={state.feedbackType} />
      <ScoreBoard score={state.score} total={state.totalAttempts} streak={state.streak} />
      <KeyboardLayout getKeyState={getKeyState} />
    </div>
  );
}
