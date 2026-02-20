import type { VimBinding } from '../types';

export const insertBindings: VimBinding[] = [
  { key: 'escape', mode: 'insert', description: 'Exit insert mode', category: 'mode-switch' },
  { key: 'ctrl+c', mode: 'insert', description: 'Exit insert mode (alternative)', category: 'mode-switch' },
  { key: 'ctrl+[', mode: 'insert', description: 'Exit insert mode (alternative)', category: 'mode-switch' },
  { key: 'ctrl+h', mode: 'insert', description: 'Delete character before cursor', category: 'editing' },
  { key: 'ctrl+w', mode: 'insert', description: 'Delete word before cursor', category: 'editing' },
  { key: 'ctrl+u', mode: 'insert', description: 'Delete from cursor to start of line', category: 'editing' },
  { key: 'ctrl+t', mode: 'insert', description: 'Indent current line', category: 'editing' },
  { key: 'ctrl+d', mode: 'insert', description: 'De-indent current line', category: 'editing' },
  { key: 'ctrl+n', mode: 'insert', description: 'Next auto-complete suggestion', category: 'other' },
  { key: 'ctrl+p', mode: 'insert', description: 'Previous auto-complete suggestion', category: 'other' },
  { key: 'ctrl+r', mode: 'insert', description: 'Insert contents of a register', category: 'register', takesCharArg: true },
  { key: 'ctrl+o', mode: 'insert', description: 'Execute one normal mode command then return', category: 'mode-switch' },
  { key: 'enter', mode: 'insert', description: 'Insert new line', category: 'editing' },
  { key: 'backspace', mode: 'insert', description: 'Delete character before cursor', category: 'editing' },
  { key: 'tab', mode: 'insert', description: 'Insert tab or trigger indentation', category: 'editing' },
];
