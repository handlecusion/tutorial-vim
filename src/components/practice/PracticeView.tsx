import { useMemo } from 'react';
import { useAppConfig } from '../../context/AppConfigContext';
import { useAppInput } from '../../context/AppInputContext';
import { getBinding } from '../../data/keybindings';
import type { KeyVisualState, SequenceResult } from '../../data/types';
import { codeToVimKey } from '../../lib/keyMap';
import { KeyboardLayout } from '../keyboard/KeyboardLayout';
import { ActionDisplay } from './ActionDisplay';
import { SequenceBuffer } from './SequenceBuffer';

interface PracticeViewProps {
  result: SequenceResult | null;
}

const MODE_COLORS = {
  normal: 'var(--mode-normal)',
  insert: 'var(--mode-insert)',
  visual: 'var(--mode-visual)',
  command: 'var(--mode-command)',
} as const;

export function PracticeView({ result }: PracticeViewProps) {
  const { state: config } = useAppConfig();
  const { state: input } = useAppInput();

  const getKeyState = useMemo(() => {
    return (keyCode: string): KeyVisualState => {
      const isActive = input.activeKeys.has(keyCode);
      const vimKey = codeToVimKey(keyCode, { shiftKey: false, ctrlKey: false, altKey: false });
      const hasBinding = Boolean(getBinding(vimKey, config.currentMode));

      return {
        isActive,
        hasBinding,
        highlightColor: MODE_COLORS[config.currentMode],
      };
    };
  }, [input.activeKeys, config.currentMode]);

  return (
    <div className="space-y-3">
      <SequenceBuffer />
      <ActionDisplay result={result} />
      <KeyboardLayout getKeyState={getKeyState} />
    </div>
  );
}
