import { useEffect, useCallback } from 'react';
import { useAppInput } from '../context/AppInputContext';
import { codeToVimKey, PREVENT_DEFAULT_CODES } from '../lib/keyMap';

// Browser shortcut codes that should NOT be intercepted even with Ctrl
const BROWSER_SHORTCUT_CODES = new Set([
  'KeyT', 'KeyW', 'KeyN', 'KeyZ', 'KeyX', 'KeyC', 'KeyV',
]);

export function useKeyboardListener(onVimKey?: (vimKey: string) => void) {
  const { dispatch } = useAppInput();

  const handleKeyDown = useCallback((event: KeyboardEvent) => {
    // PASSTHROUGH: if focused on an input/textarea/contenteditable, don't process
    const activeEl = document.activeElement;
    if (
      activeEl &&
      (activeEl.tagName === 'INPUT' ||
        activeEl.tagName === 'TEXTAREA' ||
        activeEl.getAttribute('contenteditable') === 'true')
    ) {
      return;
    }

    if (PREVENT_DEFAULT_CODES.has(event.code)) {
      if (!event.ctrlKey || !BROWSER_SHORTCUT_CODES.has(event.code)) {
        event.preventDefault();
      }
    }

    const vimKey = codeToVimKey(event.code, {
      shiftKey: event.shiftKey,
      ctrlKey: event.ctrlKey,
      altKey: event.altKey,
    });

    if (event.repeat) {
      return;
    }

    dispatch({ type: 'ADD_KEY', code: event.code });
    onVimKey?.(vimKey);
  }, [dispatch, onVimKey]);

  const handleKeyUp = useCallback((event: KeyboardEvent) => {
    dispatch({ type: 'REMOVE_KEY', code: event.code });
  }, [dispatch]);

  useEffect(() => {
    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
    };
  }, [handleKeyDown, handleKeyUp]);
}
