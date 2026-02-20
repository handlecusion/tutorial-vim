import { useAppInput } from '../../context/AppInputContext';

export function SequenceBuffer() {
  const { state } = useAppInput();
  const buffer = state.sequenceBuffer;

  return (
    <div className="flex min-h-10 items-center gap-2 rounded-md border border-slate-700/70 bg-slate-900/60 p-2">
      {buffer.length === 0 ? (
        <span className="text-sm text-slate-400">Sequence: (empty)</span>
      ) : (
        <>
          <span className="text-sm text-slate-400">Sequence:</span>
          {buffer.map((k, idx) => (
            <span key={`${k}-${idx}`} className="rounded bg-slate-700 px-2 py-1 text-xs text-slate-100">
              {k}
            </span>
          ))}
          <span className="animate-pulse text-slate-400">_</span>
        </>
      )}
    </div>
  );
}
