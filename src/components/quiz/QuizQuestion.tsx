import type { QuizQuestion as QuizQuestionType } from '../../data/types';

interface QuizQuestionProps {
  question: QuizQuestionType;
  index: number;
  total: number;
}

export function QuizQuestion({ question, index, total }: QuizQuestionProps) {
  return (
    <div className="rounded-md border border-slate-700/70 bg-slate-900/60 p-3">
      <div className="mb-1 text-xs text-slate-400">Question {index + 1} / {total} ({question.mode})</div>
      <div className="text-sm text-slate-100">{question.prompt}</div>
      <div className="mt-2 text-xs text-slate-400">Press the key sequence directly.</div>
    </div>
  );
}
