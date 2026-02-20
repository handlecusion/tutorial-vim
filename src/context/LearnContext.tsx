/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, useReducer } from 'react';
import type { ReactNode } from 'react';
import type { Difficulty, ActionCategory, VimMode } from '../data/types';

interface LearnState {
  score: number;
  totalAttempts: number;
  currentPrompt: string | null;
  currentExpectedKey: string | null;
  currentMode: VimMode;
  difficulty: Difficulty;
  categoryFilter: ActionCategory | 'all';
  feedbackMessage: string | null;
  feedbackType: 'correct' | 'incorrect' | 'hint' | null;
  streak: number;
}

type LearnAction =
  | { type: 'SET_PROMPT'; prompt: string; expectedKey: string }
  | { type: 'RECORD_CORRECT' }
  | { type: 'RECORD_INCORRECT'; feedback: string }
  | { type: 'SET_DIFFICULTY'; difficulty: Difficulty }
  | { type: 'SET_CATEGORY_FILTER'; category: ActionCategory | 'all' }
  | { type: 'SET_MODE'; mode: VimMode }
  | { type: 'SHOW_HINT'; hint: string }
  | { type: 'CLEAR_FEEDBACK' }
  | { type: 'RESET' };

const initialState: LearnState = {
  score: 0,
  totalAttempts: 0,
  currentPrompt: null,
  currentExpectedKey: null,
  currentMode: 'normal',
  difficulty: 'beginner',
  categoryFilter: 'all',
  feedbackMessage: null,
  feedbackType: null,
  streak: 0,
};

function learnReducer(state: LearnState, action: LearnAction): LearnState {
  switch (action.type) {
    case 'SET_PROMPT':
      return {
        ...state,
        currentPrompt: action.prompt,
        currentExpectedKey: action.expectedKey,
        feedbackMessage: null,
        feedbackType: null,
      };
    case 'RECORD_CORRECT':
      return {
        ...state,
        score: state.score + 1,
        totalAttempts: state.totalAttempts + 1,
        streak: state.streak + 1,
        feedbackMessage: 'Correct!',
        feedbackType: 'correct',
      };
    case 'RECORD_INCORRECT':
      return {
        ...state,
        totalAttempts: state.totalAttempts + 1,
        streak: 0,
        feedbackMessage: action.feedback,
        feedbackType: 'incorrect',
      };
    case 'SET_DIFFICULTY':
      return { ...state, difficulty: action.difficulty };
    case 'SET_CATEGORY_FILTER':
      return { ...state, categoryFilter: action.category };
    case 'SET_MODE':
      return { ...state, currentMode: action.mode };
    case 'SHOW_HINT':
      return { ...state, feedbackMessage: action.hint, feedbackType: 'hint' };
    case 'CLEAR_FEEDBACK':
      return { ...state, feedbackMessage: null, feedbackType: null };
    case 'RESET':
      return initialState;
    default:
      return state;
  }
}

interface LearnContextValue {
  state: LearnState;
  dispatch: React.Dispatch<LearnAction>;
}

const LearnContext = createContext<LearnContextValue | null>(null);

export function LearnProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(learnReducer, initialState);

  return (
    <LearnContext.Provider value={{ state, dispatch }}>
      {children}
    </LearnContext.Provider>
  );
}

export function useLearn(): LearnContextValue {
  const context = useContext(LearnContext);
  if (!context) {
    throw new Error('useLearn must be used within a LearnProvider');
  }
  return context;
}
