/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, useReducer } from 'react';
import type { ReactNode } from 'react';
import type { QuizQuestion, QuizAnswer, QuizConfig } from '../data/types';

interface QuizState {
  isActive: boolean;
  questions: QuizQuestion[];
  currentIndex: number;
  answers: QuizAnswer[];
  timeRemaining: number;
  config: QuizConfig;
}

type QuizAction =
  | { type: 'START_QUIZ'; questions: QuizQuestion[]; config: QuizConfig }
  | { type: 'SUBMIT_ANSWER'; answer: QuizAnswer }
  | { type: 'NEXT_QUESTION' }
  | { type: 'TICK_TIMER' }
  | { type: 'END_QUIZ' }
  | { type: 'UPDATE_CONFIG'; config: Partial<QuizConfig> }
  | { type: 'RESET' };

const defaultConfig: QuizConfig = {
  questionCount: 10,
  timeLimit: 60,
  modeFilter: 'all',
  categoryFilter: 'all',
  difficulty: 'all',
};

const initialState: QuizState = {
  isActive: false,
  questions: [],
  currentIndex: 0,
  answers: [],
  timeRemaining: 0,
  config: defaultConfig,
};

function quizReducer(state: QuizState, action: QuizAction): QuizState {
  switch (action.type) {
    case 'START_QUIZ':
      return {
        ...state,
        isActive: true,
        questions: action.questions,
        currentIndex: 0,
        answers: [],
        timeRemaining: action.config.timeLimit,
        config: action.config,
      };
    case 'SUBMIT_ANSWER':
      return {
        ...state,
        answers: [...state.answers, action.answer],
      };
    case 'NEXT_QUESTION': {
      const nextIndex = state.currentIndex + 1;
      if (nextIndex >= state.questions.length) {
        return { ...state, isActive: false };
      }
      return { ...state, currentIndex: nextIndex };
    }
    case 'TICK_TIMER': {
      const next = state.timeRemaining - 1;
      if (next <= 0) {
        return { ...state, timeRemaining: 0, isActive: false };
      }
      return { ...state, timeRemaining: next };
    }
    case 'END_QUIZ':
      return { ...state, isActive: false };
    case 'UPDATE_CONFIG':
      return { ...state, config: { ...state.config, ...action.config } };
    case 'RESET':
      return initialState;
    default:
      return state;
  }
}

interface QuizContextValue {
  state: QuizState;
  dispatch: React.Dispatch<QuizAction>;
}

const QuizContext = createContext<QuizContextValue | null>(null);

export function QuizProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(quizReducer, initialState);

  return (
    <QuizContext.Provider value={{ state, dispatch }}>
      {children}
    </QuizContext.Provider>
  );
}

export function useQuiz(): QuizContextValue {
  const context = useContext(QuizContext);
  if (!context) {
    throw new Error('useQuiz must be used within a QuizProvider');
  }
  return context;
}
