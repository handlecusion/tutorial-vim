import { useAppConfig } from '../../context/AppConfigContext';
import type { VimMode } from '../../data/types';

const MODES: { mode: VimMode; label: string; color: string }[] = [
  { mode: 'normal', label: 'Normal', color: 'var(--mode-normal)' },
  { mode: 'insert', label: 'Insert', color: 'var(--mode-insert)' },
  { mode: 'visual', label: 'Visual', color: 'var(--mode-visual)' },
  { mode: 'command', label: 'Command', color: 'var(--mode-command)' },
];

export function ModeSelector() {
  const { state, dispatch } = useAppConfig();

  return (
    <div className="flex flex-wrap gap-2">
      {MODES.map(({ mode, label, color }) => {
        const selected = state.currentMode === mode;
        return (
          <button
            key={mode}
            type="button"
            onClick={() => dispatch({ type: 'SET_MODE', mode })}
            className="rounded-md border px-3 py-1 text-sm transition"
            style={{
              borderColor: selected ? color : '#374151',
              background: selected ? color : 'transparent',
              color: selected ? '#0b1020' : '#e5e7eb',
            }}
          >
            {label}
          </button>
        );
      })}
    </div>
  );
}
