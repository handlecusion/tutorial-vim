import type { SequenceResult } from '../../data/types';

interface ActionDisplayProps {
  result: SequenceResult | null;
}

export function ActionDisplay({ result }: ActionDisplayProps) {
  if (!result) {
    return (
      <div className="rounded-md border border-slate-700/70 bg-slate-900/60 p-3 text-sm text-slate-300">
        Press keys to see the resolved Vim action.
      </div>
    );
  }

  if (result.status === 'pending') {
    return (
      <div className="rounded-md border border-amber-500/50 bg-amber-500/10 p-3 text-sm text-amber-200">
        Pending: <span className="font-bold">{result.buffer.join('')}</span> (next: {result.expectedNext})
      </div>
    );
  }

  if (result.status === 'invalid') {
    return (
      <div className="rounded-md border border-rose-500/50 bg-rose-500/10 p-3 text-sm text-rose-200">
        Invalid sequence: {result.buffer.join('')}
      </div>
    );
  }

  if (result.status === 'mode-switch') {
    return (
      <div className="rounded-md border border-sky-500/50 bg-sky-500/10 p-3 text-sm text-sky-200">
        Mode switched to <span className="font-bold">{result.targetMode}</span>
      </div>
    );
  }

  return (
    <div className="rounded-md border border-emerald-500/50 bg-emerald-500/10 p-3 text-sm text-emerald-100">
      <div className="font-bold">{result.action.keys}</div>
      <div>{result.action.description}</div>
      <div className="text-xs opacity-90">Category: {result.action.category}</div>
    </div>
  );
}
