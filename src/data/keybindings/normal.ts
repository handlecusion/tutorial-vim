import type { VimBinding } from '../types';

export const normalBindings: VimBinding[] = [
  // === Motions ===
  { key: 'h', mode: 'normal', description: 'Move cursor left', category: 'motion', isMotion: true, acceptsCount: true },
  { key: 'j', mode: 'normal', description: 'Move cursor down', category: 'motion', isMotion: true, acceptsCount: true },
  { key: 'k', mode: 'normal', description: 'Move cursor up', category: 'motion', isMotion: true, acceptsCount: true },
  { key: 'l', mode: 'normal', description: 'Move cursor right', category: 'motion', isMotion: true, acceptsCount: true },
  { key: 'w', mode: 'normal', description: 'Move to start of next word', category: 'motion', isMotion: true, acceptsCount: true },
  { key: 'W', mode: 'normal', description: 'Move to start of next WORD (whitespace-delimited)', category: 'motion', isMotion: true, acceptsCount: true },
  { key: 'b', mode: 'normal', description: 'Move to start of previous word', category: 'motion', isMotion: true, acceptsCount: true },
  { key: 'B', mode: 'normal', description: 'Move to start of previous WORD', category: 'motion', isMotion: true, acceptsCount: true },
  { key: 'e', mode: 'normal', description: 'Move to end of word', category: 'motion', isMotion: true, acceptsCount: true },
  { key: 'E', mode: 'normal', description: 'Move to end of WORD', category: 'motion', isMotion: true, acceptsCount: true },
  { key: '0', mode: 'normal', description: 'Move to start of line', category: 'motion', isMotion: true },
  { key: '$', mode: 'normal', description: 'Move to end of line', category: 'motion', isMotion: true, acceptsCount: true },
  { key: '^', mode: 'normal', description: 'Move to first non-blank character', category: 'motion', isMotion: true },
  { key: 'gg', mode: 'normal', description: 'Go to first line (or line N with count)', category: 'motion', isMotion: true, acceptsCount: true },
  { key: 'G', mode: 'normal', description: 'Go to last line (or line N with count)', category: 'motion', isMotion: true, acceptsCount: true },
  { key: 'f', mode: 'normal', description: 'Find character forward on line', category: 'motion', isMotion: true, takesCharArg: true, acceptsCount: true },
  { key: 'F', mode: 'normal', description: 'Find character backward on line', category: 'motion', isMotion: true, takesCharArg: true, acceptsCount: true },
  { key: 't', mode: 'normal', description: 'Move to before character forward', category: 'motion', isMotion: true, takesCharArg: true, acceptsCount: true },
  { key: 'T', mode: 'normal', description: 'Move to after character backward', category: 'motion', isMotion: true, takesCharArg: true, acceptsCount: true },
  { key: ';', mode: 'normal', description: 'Repeat last f/F/t/T forward', category: 'motion', isMotion: true, acceptsCount: true },
  { key: ',', mode: 'normal', description: 'Repeat last f/F/t/T backward', category: 'motion', isMotion: true, acceptsCount: true },
  { key: '%', mode: 'normal', description: 'Jump to matching bracket', category: 'motion', isMotion: true },
  { key: '{', mode: 'normal', description: 'Jump to previous paragraph', category: 'motion', isMotion: true, acceptsCount: true },
  { key: '}', mode: 'normal', description: 'Jump to next paragraph', category: 'motion', isMotion: true, acceptsCount: true },
  { key: '(', mode: 'normal', description: 'Jump to previous sentence', category: 'motion', isMotion: true, acceptsCount: true },
  { key: ')', mode: 'normal', description: 'Jump to next sentence', category: 'motion', isMotion: true, acceptsCount: true },
  { key: 'H', mode: 'normal', description: 'Move to top of screen', category: 'motion', isMotion: true },
  { key: 'M', mode: 'normal', description: 'Move to middle of screen', category: 'motion', isMotion: true },
  { key: 'L', mode: 'normal', description: 'Move to bottom of screen', category: 'motion', isMotion: true },
  { key: '+', mode: 'normal', description: 'Move to first non-blank of next line', category: 'motion', isMotion: true, acceptsCount: true },
  { key: '-', mode: 'normal', description: 'Move to first non-blank of previous line', category: 'motion', isMotion: true, acceptsCount: true },
  { key: '|', mode: 'normal', description: 'Move to column N', category: 'motion', isMotion: true, acceptsCount: true },

  // === Search motions ===
  { key: '/', mode: 'normal', description: 'Search forward', category: 'search', isMotion: true },
  { key: '?', mode: 'normal', description: 'Search backward', category: 'search', isMotion: true },
  { key: 'n', mode: 'normal', description: 'Repeat last search forward', category: 'search', isMotion: true, acceptsCount: true },
  { key: 'N', mode: 'normal', description: 'Repeat last search backward', category: 'search', isMotion: true, acceptsCount: true },
  { key: '*', mode: 'normal', description: 'Search word under cursor forward', category: 'search', isMotion: true },
  { key: '#', mode: 'normal', description: 'Search word under cursor backward', category: 'search', isMotion: true },

  // === Operators ===
  { key: 'd', mode: 'normal', description: 'Delete (operator, awaits motion)', category: 'operator', acceptsMotion: true, acceptsCount: true, acceptsRegister: true },
  { key: 'c', mode: 'normal', description: 'Change (operator, awaits motion)', category: 'operator', acceptsMotion: true, acceptsCount: true, acceptsRegister: true },
  { key: 'y', mode: 'normal', description: 'Yank/copy (operator, awaits motion)', category: 'operator', acceptsMotion: true, acceptsCount: true, acceptsRegister: true },
  { key: '>', mode: 'normal', description: 'Indent right (operator, awaits motion)', category: 'operator', acceptsMotion: true, acceptsCount: true },
  { key: '<', mode: 'normal', description: 'Indent left (operator, awaits motion)', category: 'operator', acceptsMotion: true, acceptsCount: true },
  { key: '=', mode: 'normal', description: 'Auto-indent (operator, awaits motion)', category: 'operator', acceptsMotion: true, acceptsCount: true },
  { key: '~', mode: 'normal', description: 'Toggle case of character under cursor', category: 'operator', acceptsCount: true },

  // === Doubled operators (line-wise) ===
  { key: 'dd', mode: 'normal', description: 'Delete entire line', category: 'operator', acceptsCount: true, acceptsRegister: true },
  { key: 'cc', mode: 'normal', description: 'Change entire line', category: 'operator', acceptsCount: true, acceptsRegister: true },
  { key: 'yy', mode: 'normal', description: 'Yank entire line', category: 'operator', acceptsCount: true, acceptsRegister: true },
  { key: '>>', mode: 'normal', description: 'Indent line right', category: 'operator', acceptsCount: true },
  { key: '<<', mode: 'normal', description: 'Indent line left', category: 'operator', acceptsCount: true },
  { key: '==', mode: 'normal', description: 'Auto-indent line', category: 'operator' },

  // === Editing ===
  { key: 'x', mode: 'normal', description: 'Delete character under cursor', category: 'editing', acceptsCount: true, acceptsRegister: true },
  { key: 'X', mode: 'normal', description: 'Delete character before cursor', category: 'editing', acceptsCount: true, acceptsRegister: true },
  { key: 'r', mode: 'normal', description: 'Replace character under cursor', category: 'editing', takesCharArg: true, acceptsCount: true },
  { key: 's', mode: 'normal', description: 'Substitute character (delete and enter insert)', category: 'editing', acceptsCount: true },
  { key: 'S', mode: 'normal', description: 'Substitute line (delete line and enter insert)', category: 'editing', acceptsCount: true },
  { key: 'o', mode: 'normal', description: 'Open new line below and enter insert mode', category: 'editing', acceptsCount: true },
  { key: 'O', mode: 'normal', description: 'Open new line above and enter insert mode', category: 'editing', acceptsCount: true },
  { key: 'p', mode: 'normal', description: 'Paste after cursor', category: 'editing', acceptsCount: true, acceptsRegister: true },
  { key: 'P', mode: 'normal', description: 'Paste before cursor', category: 'editing', acceptsCount: true, acceptsRegister: true },
  { key: 'u', mode: 'normal', description: 'Undo', category: 'editing', acceptsCount: true },
  { key: 'ctrl+r', mode: 'normal', description: 'Redo', category: 'editing', acceptsCount: true },
  { key: 'J', mode: 'normal', description: 'Join current line with next line', category: 'editing', acceptsCount: true },
  { key: '.', mode: 'normal', description: 'Repeat last change', category: 'editing', acceptsCount: true },
  { key: 'D', mode: 'normal', description: 'Delete from cursor to end of line', category: 'editing', acceptsRegister: true },
  { key: 'C', mode: 'normal', description: 'Change from cursor to end of line', category: 'editing', acceptsRegister: true },
  { key: 'Y', mode: 'normal', description: 'Yank entire line (same as yy)', category: 'editing', acceptsRegister: true },

  // === Mode switches ===
  { key: 'i', mode: 'normal', description: 'Enter insert mode before cursor', category: 'mode-switch' },
  { key: 'I', mode: 'normal', description: 'Enter insert mode at start of line', category: 'mode-switch' },
  { key: 'a', mode: 'normal', description: 'Enter insert mode after cursor', category: 'mode-switch' },
  { key: 'A', mode: 'normal', description: 'Enter insert mode at end of line', category: 'mode-switch' },
  { key: 'v', mode: 'normal', description: 'Enter visual mode (characterwise)', category: 'mode-switch' },
  { key: 'V', mode: 'normal', description: 'Enter visual mode (linewise)', category: 'mode-switch' },
  { key: 'ctrl+v', mode: 'normal', description: 'Enter visual block mode', category: 'mode-switch' },
  { key: ':', mode: 'normal', description: 'Enter command-line mode', category: 'mode-switch' },
  { key: 'R', mode: 'normal', description: 'Enter replace mode', category: 'mode-switch' },

  // === Scrolling ===
  { key: 'ctrl+u', mode: 'normal', description: 'Scroll half page up', category: 'scroll', acceptsCount: true },
  { key: 'ctrl+d', mode: 'normal', description: 'Scroll half page down', category: 'scroll', acceptsCount: true },
  { key: 'ctrl+f', mode: 'normal', description: 'Scroll full page forward', category: 'scroll', acceptsCount: true },
  { key: 'ctrl+b', mode: 'normal', description: 'Scroll full page backward', category: 'scroll', acceptsCount: true },
  { key: 'ctrl+e', mode: 'normal', description: 'Scroll screen down one line', category: 'scroll', acceptsCount: true },
  { key: 'ctrl+y', mode: 'normal', description: 'Scroll screen up one line', category: 'scroll', acceptsCount: true },
  { key: 'zz', mode: 'normal', description: 'Center screen on cursor', category: 'scroll' },
  { key: 'zt', mode: 'normal', description: 'Scroll cursor line to top', category: 'scroll' },
  { key: 'zb', mode: 'normal', description: 'Scroll cursor line to bottom', category: 'scroll' },

  // === Marks ===
  { key: 'm', mode: 'normal', description: 'Set mark at cursor position', category: 'mark', takesCharArg: true },
  { key: "'", mode: 'normal', description: "Jump to mark (line)", category: 'mark', takesCharArg: true },
  { key: '`', mode: 'normal', description: 'Jump to mark (exact position)', category: 'mark', takesCharArg: true },

  // === Registers ===
  { key: '"', mode: 'normal', description: 'Select register for next operation', category: 'register', takesCharArg: true },

  // === Macros ===
  { key: 'q', mode: 'normal', description: 'Record macro (or stop recording)', category: 'macro', takesCharArg: true },
  { key: '@', mode: 'normal', description: 'Play macro', category: 'macro', takesCharArg: true, acceptsCount: true },
  { key: '@@', mode: 'normal', description: 'Replay last macro', category: 'macro', acceptsCount: true },

  // === Folds ===
  { key: 'za', mode: 'normal', description: 'Toggle fold under cursor', category: 'fold' },
  { key: 'zo', mode: 'normal', description: 'Open fold under cursor', category: 'fold' },
  { key: 'zc', mode: 'normal', description: 'Close fold under cursor', category: 'fold' },
  { key: 'zR', mode: 'normal', description: 'Open all folds', category: 'fold' },
  { key: 'zM', mode: 'normal', description: 'Close all folds', category: 'fold' },

  // === g-prefix commands ===
  { key: 'gU', mode: 'normal', description: 'Uppercase (operator, awaits motion)', category: 'g-prefix', acceptsMotion: true },
  { key: 'gu', mode: 'normal', description: 'Lowercase (operator, awaits motion)', category: 'g-prefix', acceptsMotion: true },
  { key: 'g~', mode: 'normal', description: 'Toggle case (operator, awaits motion)', category: 'g-prefix', acceptsMotion: true },
  { key: 'gJ', mode: 'normal', description: 'Join lines without space', category: 'g-prefix' },
  { key: 'gf', mode: 'normal', description: 'Go to file under cursor', category: 'g-prefix' },
  { key: 'gd', mode: 'normal', description: 'Go to local declaration', category: 'g-prefix' },
  { key: 'gq', mode: 'normal', description: 'Format text (operator, awaits motion)', category: 'g-prefix', acceptsMotion: true },
  { key: 'gv', mode: 'normal', description: 'Reselect last visual selection', category: 'g-prefix' },
  { key: 'ge', mode: 'normal', description: 'Move to end of previous word', category: 'g-prefix', isMotion: true, acceptsCount: true },
  { key: 'gE', mode: 'normal', description: 'Move to end of previous WORD', category: 'g-prefix', isMotion: true, acceptsCount: true },

  // === Misc ===
  { key: 'ZZ', mode: 'normal', description: 'Save and quit', category: 'other' },
  { key: 'ZQ', mode: 'normal', description: 'Quit without saving', category: 'other' },
  { key: 'ctrl+g', mode: 'normal', description: 'Show file info and cursor position', category: 'other' },
  { key: 'ctrl+a', mode: 'normal', description: 'Increment number under cursor', category: 'editing', acceptsCount: true },
  { key: 'ctrl+x', mode: 'normal', description: 'Decrement number under cursor', category: 'editing', acceptsCount: true },
  { key: 'ctrl+o', mode: 'normal', description: 'Jump to previous position in jump list', category: 'motion', isMotion: true },
  { key: 'ctrl+i', mode: 'normal', description: 'Jump to next position in jump list', category: 'motion', isMotion: true },
  { key: '&', mode: 'normal', description: 'Repeat last :s substitution', category: 'other' },
];
