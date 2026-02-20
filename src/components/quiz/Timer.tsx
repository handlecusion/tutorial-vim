interface TimerProps {
  seconds: number;
}

export function Timer({ seconds }: TimerProps) {
  const danger = seconds <= 10;
  return (
    <div className={`rounded px-3 py-1 text-sm font-semibold ${danger ? 'bg-rose-500/20 text-rose-200' : 'bg-slate-800 text-slate-100'}`}>
      Time: {seconds}s
    </div>
  );
}
