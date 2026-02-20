interface PromptCardProps {
  prompt: string | null;
  mode: string;
  onSkip: () => void;
  onHint: () => void;
}

export function PromptCard({ prompt, mode, onSkip, onHint }: PromptCardProps) {
  return (
    <div className="rounded-md border border-slate-700/70 bg-slate-900/60 p-3">
      <div className="mb-1 text-xs uppercase tracking-wide text-slate-400">Mode: {mode}</div>
      <div className="text-sm text-slate-100">Press keys to: {prompt ?? 'Loading prompt...'}</div>
      <div className="mt-3 flex gap-2">
        <button type="button" onClick={onHint} className="rounded border border-slate-600 px-2 py-1 text-xs text-slate-200">Hint</button>
        <button type="button" onClick={onSkip} className="rounded border border-slate-600 px-2 py-1 text-xs text-slate-200">Skip</button>
      </div>
    </div>
  );
}
