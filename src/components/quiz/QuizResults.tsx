import type { QuizAnswer, QuizQuestion } from '../../data/types';

interface QuizResultsProps {
  answers: QuizAnswer[];
  questions: QuizQuestion[];
  score: { correct: number; total: number; percent: number };
  onRetryMissed: () => void;
}

export function QuizResults({ answers, questions, score, onRetryMissed }: QuizResultsProps) {
  const questionMap = new Map(questions.map((q) => [q.id, q]));

  return (
    <div className="space-y-3 rounded-md border border-slate-700/70 bg-slate-900/60 p-3">
      <div className="text-sm font-semibold">Score: {score.correct}/{score.total} ({score.percent}%)</div>
      <button type="button" onClick={onRetryMissed} className="rounded border border-slate-600 px-2 py-1 text-xs text-slate-200">
        Retry missed
      </button>
      <div className="space-y-2">
        {answers.map((answer) => {
          const q = questionMap.get(answer.questionId);
          return (
            <div key={answer.questionId} className="rounded border border-slate-700 p-2 text-xs">
              <div className="text-slate-200">{q?.prompt ?? answer.questionId}</div>
              <div className={answer.correct ? 'text-emerald-300' : 'text-rose-300'}>
                Your answer: {answer.userAnswer} ({answer.correct ? 'correct' : 'wrong'})
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
