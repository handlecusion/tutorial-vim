interface FeedbackOverlayProps {
  message: string | null;
  type: 'correct' | 'incorrect' | 'hint' | null;
}

export function FeedbackOverlay({ message, type }: FeedbackOverlayProps) {
  if (!message || !type) return null;

  const color = type === 'correct'
    ? 'border-emerald-500/50 bg-emerald-500/10 text-emerald-100'
    : type === 'incorrect'
      ? 'border-rose-500/50 bg-rose-500/10 text-rose-100'
      : 'border-amber-500/50 bg-amber-500/10 text-amber-100';

  return <div className={`rounded-md border p-2 text-sm ${color}`}>{message}</div>;
}
