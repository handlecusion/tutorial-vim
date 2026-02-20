import type { KeyDisplayInfo, KeyVisualState } from '../../data/types';

interface KeyProps {
  keyData: KeyDisplayInfo;
  visualState: KeyVisualState;
  onClick?: (code: string) => void;
}

export function Key({ keyData, visualState, onClick }: KeyProps) {
  const width = `${(keyData.width ?? 1) * 2.5}rem`;
  const active = visualState.isActive;
  const bg = active ? visualState.highlightColor ?? '#475569' : '#111827';

  return (
    <button
      type="button"
      onClick={() => onClick?.(keyData.code)}
      className="relative flex h-10 items-center justify-center rounded-md border text-xs font-semibold transition"
      style={{
        width,
        borderColor: visualState.hasBinding ? '#475569' : '#1f2937',
        background: bg,
        color: visualState.hasBinding ? '#f8fafc' : '#6b7280',
        transform: active ? 'scale(0.97)' : 'scale(1)',
        boxShadow: visualState.glowEffect ? `0 0 10px ${visualState.highlightColor ?? '#22c55e'}` : 'none',
      }}
      aria-label={`Key ${keyData.label}`}
    >
      {keyData.label}
    </button>
  );
}
