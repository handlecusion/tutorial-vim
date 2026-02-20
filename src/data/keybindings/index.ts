import type { VimBinding, VimMode } from '../types';
import { normalBindings } from './normal';
import { insertBindings } from './insert';
import { visualBindings } from './visual';
import { commandBindings } from './command';

export const ALL_BINDINGS: VimBinding[] = [
  ...normalBindings,
  ...insertBindings,
  ...visualBindings,
  ...commandBindings,
];

export function getBinding(key: string, mode: VimMode): VimBinding | null {
  return ALL_BINDINGS.find(b => b.key === key && b.mode === mode) ?? null;
}

export function getBindingsForMode(mode: VimMode): VimBinding[] {
  return ALL_BINDINGS.filter(b => b.mode === mode);
}

export { normalBindings, insertBindings, visualBindings, commandBindings };
