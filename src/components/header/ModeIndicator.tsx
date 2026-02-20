import { useAppConfig } from '../../context/AppConfigContext';

const MODE_TEXT: Record<string, string> = {
  normal: 'NORMAL',
  insert: 'INSERT',
  visual: 'VISUAL',
  command: 'COMMAND',
};

const MODE_COLOR: Record<string, string> = {
  normal: 'var(--mode-normal)',
  insert: 'var(--mode-insert)',
  visual: 'var(--mode-visual)',
  command: 'var(--mode-command)',
};

export function ModeIndicator() {
  const { state } = useAppConfig();

  return (
    <div
      className="rounded-md px-3 py-1 text-xs font-bold tracking-widest"
      style={{ background: MODE_COLOR[state.currentMode], color: '#0b1020' }}
    >
      {MODE_TEXT[state.currentMode]}
    </div>
  );
}
