/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, useReducer, useRef, useCallback } from 'react';
import type { ReactNode } from 'react';

interface AppInputState {
  activeKeys: Set<string>;
  sequenceBuffer: string[];
}

type AppInputAction =
  | { type: 'ADD_KEY'; code: string }
  | { type: 'REMOVE_KEY'; code: string }
  | { type: 'SET_SEQUENCE'; buffer: string[] }
  | { type: 'CLEAR_SEQUENCE' };

const initialState: AppInputState = {
  activeKeys: new Set<string>(),
  sequenceBuffer: [],
};

function appInputReducer(state: AppInputState, action: AppInputAction): AppInputState {
  switch (action.type) {
    case 'ADD_KEY': {
      const nextKeys = new Set(state.activeKeys);
      nextKeys.add(action.code);
      return {
        ...state,
        activeKeys: nextKeys,
      };
    }
    case 'REMOVE_KEY': {
      const nextKeys = new Set(state.activeKeys);
      nextKeys.delete(action.code);
      return { ...state, activeKeys: nextKeys };
    }
    case 'SET_SEQUENCE':
      return {
        ...state,
        sequenceBuffer: [...action.buffer],
      };
    case 'CLEAR_SEQUENCE':
      return { ...state, sequenceBuffer: [] };
    default:
      return state;
  }
}

interface AppInputContextValue {
  state: AppInputState;
  dispatch: React.Dispatch<AppInputAction>;
  clearSequenceAfterTimeout: () => void;
}

const AppInputContext = createContext<AppInputContextValue | null>(null);

const SEQUENCE_TIMEOUT_MS = 1500;

export function AppInputProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(appInputReducer, initialState);
  const sequenceTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const clearSequenceAfterTimeout = useCallback(() => {
    if (sequenceTimeoutRef.current) {
      clearTimeout(sequenceTimeoutRef.current);
    }
    sequenceTimeoutRef.current = setTimeout(() => {
      dispatch({ type: 'CLEAR_SEQUENCE' });
      sequenceTimeoutRef.current = null;
    }, SEQUENCE_TIMEOUT_MS);
  }, []);

  return (
    <AppInputContext.Provider value={{ state, dispatch, clearSequenceAfterTimeout }}>
      {children}
    </AppInputContext.Provider>
  );
}

export function useAppInput(): AppInputContextValue {
  const context = useContext(AppInputContext);
  if (!context) {
    throw new Error('useAppInput must be used within an AppInputProvider');
  }
  return context;
}
