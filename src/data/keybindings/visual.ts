import type { VimBinding } from '../types';

export const visualBindings: VimBinding[] = [
  // === Motions (extend selection) ===
  { key: 'h', mode: 'visual', description: 'Extend selection left', category: 'motion', isMotion: true, acceptsCount: true },
  { key: 'j', mode: 'visual', description: 'Extend selection down', category: 'motion', isMotion: true, acceptsCount: true },
  { key: 'k', mode: 'visual', description: 'Extend selection up', category: 'motion', isMotion: true, acceptsCount: true },
  { key: 'l', mode: 'visual', description: 'Extend selection right', category: 'motion', isMotion: true, acceptsCount: true },
  { key: 'w', mode: 'visual', description: 'Extend to start of next word', category: 'motion', isMotion: true, acceptsCount: true },
  { key: 'b', mode: 'visual', description: 'Extend to start of previous word', category: 'motion', isMotion: true, acceptsCount: true },
  { key: 'e', mode: 'visual', description: 'Extend to end of word', category: 'motion', isMotion: true, acceptsCount: true },
  { key: '0', mode: 'visual', description: 'Extend to start of line', category: 'motion', isMotion: true },
  { key: '$', mode: 'visual', description: 'Extend to end of line', category: 'motion', isMotion: true },
  { key: '^', mode: 'visual', description: 'Extend to first non-blank', category: 'motion', isMotion: true },
  { key: 'gg', mode: 'visual', description: 'Extend to first line', category: 'motion', isMotion: true },
  { key: 'G', mode: 'visual', description: 'Extend to last line', category: 'motion', isMotion: true },
  { key: '%', mode: 'visual', description: 'Extend to matching bracket', category: 'motion', isMotion: true },
  { key: 'f', mode: 'visual', description: 'Extend to character forward', category: 'motion', isMotion: true, takesCharArg: true },
  { key: 'F', mode: 'visual', description: 'Extend to character backward', category: 'motion', isMotion: true, takesCharArg: true },

  // === Operators (applied to selection) ===
  { key: 'd', mode: 'visual', description: 'Delete selection', category: 'operator', acceptsRegister: true },
  { key: 'c', mode: 'visual', description: 'Change selection', category: 'operator', acceptsRegister: true },
  { key: 'y', mode: 'visual', description: 'Yank selection', category: 'operator', acceptsRegister: true },
  { key: '>', mode: 'visual', description: 'Indent selection right', category: 'operator' },
  { key: '<', mode: 'visual', description: 'Indent selection left', category: 'operator' },
  { key: '=', mode: 'visual', description: 'Auto-indent selection', category: 'operator' },
  { key: '~', mode: 'visual', description: 'Toggle case of selection', category: 'operator' },
  { key: 'u', mode: 'visual', description: 'Lowercase selection', category: 'operator' },
  { key: 'U', mode: 'visual', description: 'Uppercase selection', category: 'operator' },

  // === Mode switches ===
  { key: 'v', mode: 'visual', description: 'Toggle characterwise visual mode', category: 'mode-switch' },
  { key: 'V', mode: 'visual', description: 'Toggle linewise visual mode', category: 'mode-switch' },
  { key: 'ctrl+v', mode: 'visual', description: 'Toggle blockwise visual mode', category: 'mode-switch' },
  { key: 'escape', mode: 'visual', description: 'Exit visual mode', category: 'mode-switch' },

  // === Text objects ===
  { key: 'iw', mode: 'visual', description: 'Select inner word', category: 'text-object', isTextObject: true },
  { key: 'aw', mode: 'visual', description: 'Select a word (with surrounding space)', category: 'text-object', isTextObject: true },
  { key: 'i"', mode: 'visual', description: 'Select inside double quotes', category: 'text-object', isTextObject: true },
  { key: 'a"', mode: 'visual', description: 'Select around double quotes', category: 'text-object', isTextObject: true },
  { key: "i'", mode: 'visual', description: 'Select inside single quotes', category: 'text-object', isTextObject: true },
  { key: "a'", mode: 'visual', description: 'Select around single quotes', category: 'text-object', isTextObject: true },
  { key: 'i(', mode: 'visual', description: 'Select inside parentheses', category: 'text-object', isTextObject: true },
  { key: 'a(', mode: 'visual', description: 'Select around parentheses', category: 'text-object', isTextObject: true },
  { key: 'i{', mode: 'visual', description: 'Select inside curly braces', category: 'text-object', isTextObject: true },
  { key: 'a{', mode: 'visual', description: 'Select around curly braces', category: 'text-object', isTextObject: true },
  { key: 'ip', mode: 'visual', description: 'Select inner paragraph', category: 'text-object', isTextObject: true },
  { key: 'ap', mode: 'visual', description: 'Select a paragraph', category: 'text-object', isTextObject: true },
  { key: 'it', mode: 'visual', description: 'Select inside HTML/XML tag', category: 'text-object', isTextObject: true },
  { key: 'at', mode: 'visual', description: 'Select around HTML/XML tag', category: 'text-object', isTextObject: true },

  // === Other ===
  { key: 'o', mode: 'visual', description: 'Move cursor to other end of selection', category: 'other' },
  { key: 'O', mode: 'visual', description: 'Move cursor to other corner of block', category: 'other' },
  { key: 'p', mode: 'visual', description: 'Paste over selection', category: 'editing', acceptsRegister: true },
  { key: 'gq', mode: 'visual', description: 'Format selected text', category: 'g-prefix' },
  { key: ':', mode: 'visual', description: 'Enter command mode for selection', category: 'mode-switch' },
  { key: '"', mode: 'visual', description: 'Select register for next operation', category: 'register', takesCharArg: true },
  { key: 'r', mode: 'visual', description: 'Replace every character in selection', category: 'editing', takesCharArg: true },
  { key: 'J', mode: 'visual', description: 'Join selected lines', category: 'editing' },
];
