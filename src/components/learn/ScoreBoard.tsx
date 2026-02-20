interface ScoreBoardProps {
  score: number;
  total: number;
  streak: number;
}

export function ScoreBoard({ score, total, streak }: ScoreBoardProps) {
  const percent = total === 0 ? 0 : Math.round((score / total) * 100);

  return (
    <div className="grid grid-cols-3 gap-2 text-sm">
      <div className="rounded border border-slate-700/70 bg-slate-900/60 p-2 text-center">Correct: {score}</div>
      <div className="rounded border border-slate-700/70 bg-slate-900/60 p-2 text-center">Total: {total}</div>
      <div className="rounded border border-slate-700/70 bg-slate-900/60 p-2 text-center">Rate: {percent}% / Streak: {streak}</div>
    </div>
  );
}
