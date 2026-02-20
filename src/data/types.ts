export type VimMode = 'normal' | 'insert' | 'visual' | 'command';
export type ViewType = 'practice' | 'learn' | 'quiz';
export type Difficulty = 'beginner' | 'intermediate' | 'advanced';

export type ActionCategory =
  | 'motion'
  | 'operator'
  | 'text-object'
  | 'editing'
  | 'mode-switch'
  | 'search'
  | 'scroll'
  | 'mark'
  | 'register'
  | 'macro'
  | 'fold'
  | 'g-prefix'
  | 'other';

export interface VimBinding {
  key: string;
  mode: VimMode;
  description: string;
  category: ActionCategory;
  acceptsCount?: boolean;
  acceptsMotion?: boolean;
  acceptsRegister?: boolean;
  isMotion?: boolean;
  isTextObject?: boolean;
  takesCharArg?: boolean;
}

export interface KeyDisplayInfo {
  label: string;
  code: string;
  width?: number;
  row: number;
}

export interface KeyVisualState {
  isActive: boolean;
  hasBinding: boolean;
  highlightColor?: string;
  glowEffect?: boolean;
  categoryColor?: string;
}

export interface QuizQuestion {
  id: string;
  prompt: string;
  acceptedAnswers: string[];
  mode: VimMode;
  category: ActionCategory;
  difficulty: Difficulty;
}

export interface QuizAnswer {
  questionId: string;
  userAnswer: string;
  correct: boolean;
}

export interface QuizConfig {
  questionCount: number;
  timeLimit: number;
  modeFilter: VimMode | 'all';
  categoryFilter: ActionCategory | 'all';
  difficulty: Difficulty | 'all';
}

export interface ResolvedAction {
  keys: string;
  description: string;
  category: ActionCategory;
}

export type SequenceResult =
  | { status: 'complete'; action: ResolvedAction; buffer: string[] }
  | { status: 'pending'; buffer: string[]; expectedNext: string }
  | { status: 'invalid'; buffer: string[] }
  | { status: 'mode-switch'; targetMode: VimMode; buffer: string[] };
