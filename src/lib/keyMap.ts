// Three namespaces:
// 1. event.code ("KeyJ") - physical key from browser
// 2. vim key ("j") - used for binding lookups
// 3. display label ("J") - shown on keyboard UI

const CODE_TO_VIM_KEY: Record<string, string> = {
  KeyA: 'a', KeyB: 'b', KeyC: 'c', KeyD: 'd', KeyE: 'e',
  KeyF: 'f', KeyG: 'g', KeyH: 'h', KeyI: 'i', KeyJ: 'j',
  KeyK: 'k', KeyL: 'l', KeyM: 'm', KeyN: 'n', KeyO: 'o',
  KeyP: 'p', KeyQ: 'q', KeyR: 'r', KeyS: 's', KeyT: 't',
  KeyU: 'u', KeyV: 'v', KeyW: 'w', KeyX: 'x', KeyY: 'y',
  KeyZ: 'z',
  Digit0: '0', Digit1: '1', Digit2: '2', Digit3: '3', Digit4: '4',
  Digit5: '5', Digit6: '6', Digit7: '7', Digit8: '8', Digit9: '9',
  BracketLeft: '[', BracketRight: ']',
  Semicolon: ';', Quote: "'",
  Comma: ',', Period: '.', Slash: '/',
  Backslash: '\\', Minus: '-', Equal: '=', Backquote: '`',
  Space: ' ', Enter: 'enter', Escape: 'escape', Backspace: 'backspace',
  Tab: 'tab',
};

const CODE_TO_DISPLAY: Record<string, string> = {
  KeyA: 'A', KeyB: 'B', KeyC: 'C', KeyD: 'D', KeyE: 'E',
  KeyF: 'F', KeyG: 'G', KeyH: 'H', KeyI: 'I', KeyJ: 'J',
  KeyK: 'K', KeyL: 'L', KeyM: 'M', KeyN: 'N', KeyO: 'O',
  KeyP: 'P', KeyQ: 'Q', KeyR: 'R', KeyS: 'S', KeyT: 'T',
  KeyU: 'U', KeyV: 'V', KeyW: 'W', KeyX: 'X', KeyY: 'Y',
  KeyZ: 'Z',
  Digit0: '0', Digit1: '1', Digit2: '2', Digit3: '3', Digit4: '4',
  Digit5: '5', Digit6: '6', Digit7: '7', Digit8: '8', Digit9: '9',
  BracketLeft: '[', BracketRight: ']',
  Semicolon: ';', Quote: "'",
  Comma: ',', Period: '.', Slash: '/',
  Backslash: '\\', Minus: '-', Equal: '=', Backquote: '`',
  Space: 'Space', Enter: 'Enter', Escape: 'Esc', Backspace: '\u232b',
  Tab: 'Tab', CapsLock: 'Caps',
  ShiftLeft: 'Shift', ShiftRight: 'Shift',
  ControlLeft: 'Ctrl', ControlRight: 'Ctrl',
  AltLeft: 'Alt', AltRight: 'Alt',
};

export interface KeyEventModifiers {
  shiftKey: boolean;
  ctrlKey: boolean;
  altKey: boolean;
}

const SHIFT_SYMBOLS: Record<string, string> = {
  Digit1: '!', Digit2: '@', Digit3: '#', Digit4: '$', Digit5: '%',
  Digit6: '^', Digit7: '&', Digit8: '*', Digit9: '(', Digit0: ')',
  Minus: '_', Equal: '+', BracketLeft: '{', BracketRight: '}',
  Backslash: '|', Semicolon: ':', Quote: '"', Comma: '<', Period: '>',
  Slash: '?', Backquote: '~',
};

export function codeToVimKey(code: string, modifiers: KeyEventModifiers): string {
  if (modifiers.ctrlKey) {
    const base = CODE_TO_VIM_KEY[code];
    if (base && base.length === 1) return `ctrl+${base}`;
  }
  if (modifiers.shiftKey) {
    const base = CODE_TO_VIM_KEY[code];
    if (base && /^[a-z]$/.test(base)) return base.toUpperCase();
    if (SHIFT_SYMBOLS[code]) return SHIFT_SYMBOLS[code];
  }
  return CODE_TO_VIM_KEY[code] ?? code.toLowerCase();
}

export function vimKeyToCode(vimKey: string): string | null {
  const entry = Object.entries(CODE_TO_VIM_KEY).find(([, v]) => v === vimKey);
  return entry ? entry[0] : null;
}

export function codeToDisplayLabel(code: string): string {
  return CODE_TO_DISPLAY[code] ?? code;
}

export function vimKeyToDisplayLabel(vimKey: string): string {
  const code = vimKeyToCode(vimKey);
  return code ? codeToDisplayLabel(code) : vimKey;
}

export const PREVENT_DEFAULT_CODES = new Set([
  'KeyA', 'KeyB', 'KeyC', 'KeyD', 'KeyE', 'KeyF', 'KeyG', 'KeyH', 'KeyI', 'KeyJ',
  'KeyK', 'KeyL', 'KeyM', 'KeyN', 'KeyO', 'KeyP', 'KeyQ', 'KeyR', 'KeyS', 'KeyT',
  'KeyU', 'KeyV', 'KeyW', 'KeyX', 'KeyY', 'KeyZ',
  'Digit0', 'Digit1', 'Digit2', 'Digit3', 'Digit4',
  'Digit5', 'Digit6', 'Digit7', 'Digit8', 'Digit9',
  'BracketLeft', 'BracketRight', 'Semicolon', 'Quote',
  'Comma', 'Period', 'Slash', 'Backslash', 'Minus', 'Equal', 'Backquote',
  'Space', 'Enter', 'Escape', 'Backspace', 'Tab',
]);
