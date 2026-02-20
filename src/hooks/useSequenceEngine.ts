import { useCallback, useRef } from 'react';
import { SequenceEngine } from '../engine/SequenceEngine';
import { useAppConfig } from '../context/AppConfigContext';
import { useAppInput } from '../context/AppInputContext';
import type { SequenceResult } from '../data/types';

export function useSequenceEngine() {
  const engine = useRef(new SequenceEngine());
  const { state: configState, dispatch: configDispatch } = useAppConfig();
  const { dispatch: inputDispatch } = useAppInput();
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const resetTimeout = useCallback(() => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    timeoutRef.current = setTimeout(() => {
      engine.current.reset();
      inputDispatch({ type: 'CLEAR_SEQUENCE' });
    }, 1500);
  }, [inputDispatch]);

  const processKey = useCallback((vimKey: string): SequenceResult => {
    const result = engine.current.processKey(vimKey, configState.currentMode);

    if (result.status === 'mode-switch') {
      configDispatch({ type: 'SET_MODE', mode: result.targetMode });
      engine.current.reset();
      inputDispatch({ type: 'CLEAR_SEQUENCE' });
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    } else if (result.status === 'pending') {
      inputDispatch({ type: 'SET_SEQUENCE', buffer: result.buffer });
      resetTimeout();
    } else {
      // complete or invalid
      inputDispatch({ type: 'CLEAR_SEQUENCE' });
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    }

    return result;
  }, [configState.currentMode, configDispatch, inputDispatch, resetTimeout]);

  return { processKey };
}
