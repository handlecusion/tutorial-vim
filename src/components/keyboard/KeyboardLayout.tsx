import { KEYBOARD_LAYOUT } from '../../data/keyboard-layout';
import type { KeyVisualState } from '../../data/types';
import { KeyboardRow } from './KeyboardRow';

interface KeyboardLayoutProps {
  getKeyState: (keyCode: string) => KeyVisualState;
}

export function KeyboardLayout({ getKeyState }: KeyboardLayoutProps) {
  return (
    <section className="w-full overflow-x-auto rounded-lg border border-slate-700/70 bg-slate-900/60 p-3">
      <div className="mx-auto flex min-w-[780px] max-w-[980px] flex-col gap-1">
        {KEYBOARD_LAYOUT.map((row, index) => (
          <KeyboardRow key={index} keys={row} rowIndex={index} getKeyState={getKeyState} />
        ))}
      </div>
    </section>
  );
}
