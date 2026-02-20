import type { KeyDisplayInfo, KeyVisualState } from '../../data/types';
import { Key } from './Key';

interface KeyboardRowProps {
  keys: KeyDisplayInfo[];
  rowIndex: number;
  getKeyState: (keyCode: string) => KeyVisualState;
}

const ROW_INDENT: Record<number, string> = {
  0: 'ml-0',
  1: 'ml-1',
  2: 'ml-2',
  3: 'ml-3',
  4: 'ml-2',
};

export function KeyboardRow({ keys, rowIndex, getKeyState }: KeyboardRowProps) {
  return (
    <div className={`flex gap-1 ${ROW_INDENT[rowIndex] ?? 'ml-0'}`}>
      {keys.map((keyData) => (
        <Key key={keyData.code} keyData={keyData} visualState={getKeyState(keyData.code)} />
      ))}
    </div>
  );
}
