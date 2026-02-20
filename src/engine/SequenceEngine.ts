import type { VimMode, ActionCategory, SequenceResult } from '../data/types';
import { getBinding } from '../data/keybindings/index';

type EngineState =
  | 'IDLE'
  | 'COUNT'
  | 'REGISTER_NAME'
  | 'OPERATOR'
  | 'OPERATOR_COUNT'
  | 'MOTION_OR_TEXTOBJ'
  | 'G_PREFIX'
  | 'Z_PREFIX'
  | 'CHAR_ARGUMENT';

interface EngineContext {
  state: EngineState;
  buffer: string[];
  count: number;
  register: string | null;
  pendingOperator: string | null;
  charArgCommand: string | null;
}

const G_PREFIX_COMMANDS: Record<string, { description: string; category: ActionCategory }> = {
  'g': { description: 'Go to first line', category: 'motion' },
  'U': { description: 'Uppercase {motion}', category: 'operator' },
  'u': { description: 'Lowercase {motion}', category: 'operator' },
  '~': { description: 'Toggle case {motion}', category: 'operator' },
  'J': { description: 'Join lines without space', category: 'editing' },
  'f': { description: 'Edit file under cursor', category: 'other' },
  'd': { description: 'Go to local declaration', category: 'motion' },
  'q': { description: 'Format text {motion}', category: 'operator' },
  'e': { description: 'Go to end of previous word', category: 'motion' },
  'v': { description: 'Reselect last visual area', category: 'mode-switch' },
};

const Z_PREFIX_COMMANDS: Record<string, { description: string; category: ActionCategory }> = {
  'z': { description: 'Center cursor on screen', category: 'scroll' },
  't': { description: 'Scroll cursor to top of screen', category: 'scroll' },
  'b': { description: 'Scroll cursor to bottom of screen', category: 'scroll' },
  'o': { description: 'Open fold under cursor', category: 'fold' },
  'O': { description: 'Open all folds under cursor', category: 'fold' },
  'c': { description: 'Close fold under cursor', category: 'fold' },
  'C': { description: 'Close all folds under cursor', category: 'fold' },
  'a': { description: 'Toggle fold under cursor', category: 'fold' },
  'A': { description: 'Toggle all folds under cursor', category: 'fold' },
};

const MODE_SWITCH_KEYS: Record<string, VimMode> = {
  'i': 'insert', 'I': 'insert', 'a': 'insert', 'A': 'insert',
  'o': 'insert', 'O': 'insert', 's': 'insert', 'S': 'insert',
  'v': 'visual', 'V': 'visual',
  ':': 'command',
};

const OPERATORS = new Set(['d', 'c', 'y', '>', '<', '=', '~']);

const CHAR_ARG_COMMANDS = new Set(['f', 'F', 't', 'T', 'r', 'm', "'", '`']);

export class SequenceEngine {
  private ctx: EngineContext = this.fresh();

  private fresh(): EngineContext {
    return {
      state: 'IDLE',
      buffer: [],
      count: 0,
      register: null,
      pendingOperator: null,
      charArgCommand: null,
    };
  }

  reset(): void {
    this.ctx = this.fresh();
  }

  getBuffer(): string[] {
    return [...this.ctx.buffer];
  }

  processKey(key: string, mode: VimMode): SequenceResult {
    // Escape always resets
    if (key === 'escape') {
      const wasIdle = this.ctx.state === 'IDLE';
      this.ctx = this.fresh();
      if (!wasIdle || mode !== 'normal') {
        return { status: 'mode-switch', targetMode: 'normal', buffer: [] };
      }
      return {
        status: 'complete',
        action: { keys: 'Esc', description: 'Return to Normal mode', category: 'mode-switch' },
        buffer: [],
      };
    }

    // Modifier combos resolve immediately
    if (key.startsWith('ctrl+') || key.startsWith('alt+')) {
      const binding = getBinding(key, mode);
      this.ctx = this.fresh();
      if (binding) {
        return {
          status: 'complete',
          action: { keys: key, description: binding.description, category: binding.category },
          buffer: [key],
        };
      }
      return { status: 'invalid', buffer: [key] };
    }

    this.ctx.buffer.push(key);

    switch (this.ctx.state) {
      case 'IDLE':
        return this.handleIdle(key, mode);
      case 'COUNT':
        return this.handleCount(key, mode);
      case 'REGISTER_NAME':
        return this.handleRegisterName(key);
      case 'OPERATOR':
        return this.handleOperator(key, mode);
      case 'OPERATOR_COUNT':
        return this.handleOperatorCount(key, mode);
      case 'MOTION_OR_TEXTOBJ':
        return this.handleMotionOrTextObj(key, mode);
      case 'G_PREFIX':
        return this.handleGPrefix(key);
      case 'Z_PREFIX':
        return this.handleZPrefix(key);
      case 'CHAR_ARGUMENT':
        return this.handleCharArgument(key);
      default:
        this.ctx = this.fresh();
        return { status: 'invalid', buffer: [] };
    }
  }

  private handleIdle(key: string, mode: VimMode): SequenceResult {
    // Mode-switch keys in IDLE (normal or visual mode)
    if (mode === 'normal' || mode === 'visual') {
      if (MODE_SWITCH_KEYS[key]) {
        const buf = [...this.ctx.buffer];
        this.ctx = this.fresh();
        return { status: 'mode-switch', targetMode: MODE_SWITCH_KEYS[key], buffer: buf };
      }
    }

    // Count start (1-9, NOT 0)
    if (/^[1-9]$/.test(key)) {
      this.ctx.count = parseInt(key);
      this.ctx.state = 'COUNT';
      return { status: 'pending', buffer: [...this.ctx.buffer], expectedNext: 'count/operator/motion' };
    }

    // 0 in IDLE = motion "go to line start"
    if (key === '0') {
      const buf = [...this.ctx.buffer];
      this.ctx = this.fresh();
      return {
        status: 'complete',
        action: { keys: '0', description: 'Go to first character of line', category: 'motion' },
        buffer: buf,
      };
    }

    // Register prefix
    if (key === '"') {
      this.ctx.state = 'REGISTER_NAME';
      return { status: 'pending', buffer: [...this.ctx.buffer], expectedNext: 'register name (a-z)' };
    }

    // g-prefix
    if (key === 'g') {
      this.ctx.state = 'G_PREFIX';
      return { status: 'pending', buffer: [...this.ctx.buffer], expectedNext: 'g-command key' };
    }

    // z-prefix
    if (key === 'z') {
      this.ctx.state = 'Z_PREFIX';
      return { status: 'pending', buffer: [...this.ctx.buffer], expectedNext: 'z-command key' };
    }

    // Char-argument commands
    if (CHAR_ARG_COMMANDS.has(key)) {
      this.ctx.charArgCommand = key;
      this.ctx.state = 'CHAR_ARGUMENT';
      return { status: 'pending', buffer: [...this.ctx.buffer], expectedNext: 'character argument' };
    }

    // Operators (only in normal mode)
    if (OPERATORS.has(key) && mode === 'normal') {
      this.ctx.pendingOperator = key;
      this.ctx.state = 'OPERATOR';
      return { status: 'pending', buffer: [...this.ctx.buffer], expectedNext: 'motion or text-object' };
    }

    // Standalone binding lookup
    const binding = getBinding(key, mode);
    if (binding) {
      const buf = [...this.ctx.buffer];
      this.ctx = this.fresh();
      return {
        status: 'complete',
        action: { keys: key, description: binding.description, category: binding.category },
        buffer: buf,
      };
    }

    // Unknown key
    const buf = [...this.ctx.buffer];
    this.ctx = this.fresh();
    return { status: 'invalid', buffer: buf };
  }

  private handleCount(key: string, mode: VimMode): SequenceResult {
    // Continue count (0-9)
    if (/^[0-9]$/.test(key)) {
      this.ctx.count = this.ctx.count * 10 + parseInt(key);
      return { status: 'pending', buffer: [...this.ctx.buffer], expectedNext: 'count/operator/motion' };
    }

    // Register prefix after count
    if (key === '"') {
      this.ctx.state = 'REGISTER_NAME';
      return { status: 'pending', buffer: [...this.ctx.buffer], expectedNext: 'register name' };
    }

    // Operator after count
    if (OPERATORS.has(key) && mode === 'normal') {
      this.ctx.pendingOperator = key;
      this.ctx.state = 'OPERATOR';
      return { status: 'pending', buffer: [...this.ctx.buffer], expectedNext: 'motion or text-object' };
    }

    // g-prefix after count
    if (key === 'g') {
      this.ctx.state = 'G_PREFIX';
      return { status: 'pending', buffer: [...this.ctx.buffer], expectedNext: 'g-command key' };
    }

    // Char-arg commands after count
    if (CHAR_ARG_COMMANDS.has(key)) {
      this.ctx.charArgCommand = key;
      this.ctx.state = 'CHAR_ARGUMENT';
      return { status: 'pending', buffer: [...this.ctx.buffer], expectedNext: 'character argument' };
    }

    // Any binding with count
    const binding = getBinding(key, mode);
    if (binding) {
      const countStr = this.ctx.count > 0 ? `${this.ctx.count}` : '';
      const desc = this.ctx.count > 0 ? `${binding.description} (\u00d7${this.ctx.count})` : binding.description;
      const buf = [...this.ctx.buffer];
      this.ctx = this.fresh();
      return {
        status: 'complete',
        action: { keys: `${countStr}${key}`, description: desc, category: binding.category },
        buffer: buf,
      };
    }

    const buf = [...this.ctx.buffer];
    this.ctx = this.fresh();
    return { status: 'invalid', buffer: buf };
  }

  private handleRegisterName(key: string): SequenceResult {
    this.ctx.register = key;
    // After register name, go to a state waiting for operator/action
    // We reuse OPERATOR state with pendingOperator = null
    this.ctx.state = 'OPERATOR';
    this.ctx.pendingOperator = null;
    return { status: 'pending', buffer: [...this.ctx.buffer], expectedNext: 'operator (d, y, c, ...)' };
  }

  private handleOperator(key: string, mode: VimMode): SequenceResult {
    const op = this.ctx.pendingOperator;

    // If no operator yet (came from REGISTER_NAME), treat key as operator
    if (!op) {
      if (OPERATORS.has(key)) {
        this.ctx.pendingOperator = key;
        return { status: 'pending', buffer: [...this.ctx.buffer], expectedNext: 'motion or text-object' };
      }
      const buf = [...this.ctx.buffer];
      this.ctx = this.fresh();
      return { status: 'invalid', buffer: buf };
    }

    // Doubled operator (dd, yy, cc, etc.)
    if (key === op) {
      const count = this.ctx.count;
      const countStr = count > 0 ? `${count}` : '';
      const doubled = `${op}${op}`;
      const binding = getBinding(doubled, mode);
      const regStr = this.ctx.register ? `"${this.ctx.register}` : '';
      // Always use our description generator when count is present so it includes the count
      const desc = count > 0
        ? this.getDoubledOpDescription(op, count)
        : (binding?.description ?? this.getDoubledOpDescription(op, 0));
      const buf = [...this.ctx.buffer];
      this.ctx = this.fresh();
      return {
        status: 'complete',
        action: { keys: `${regStr}${countStr}${doubled}`, description: desc, category: 'operator' },
        buffer: buf,
      };
    }

    // Count after operator
    if (/^[1-9]$/.test(key)) {
      this.ctx.state = 'OPERATOR_COUNT';
      return { status: 'pending', buffer: [...this.ctx.buffer], expectedNext: 'count/motion' };
    }

    // i/a prefix for text objects
    if (key === 'i' || key === 'a') {
      this.ctx.state = 'MOTION_OR_TEXTOBJ';
      return {
        status: 'pending',
        buffer: [...this.ctx.buffer],
        expectedNext: 'text-object character (w, W, ", \', (, [, {, ...)',
      };
    }

    // g-prefix motion after operator
    if (key === 'g') {
      this.ctx.state = 'G_PREFIX';
      return { status: 'pending', buffer: [...this.ctx.buffer], expectedNext: 'g-motion key' };
    }

    // Char-arg commands used as motions (f, t, F, T)
    if (['f', 'F', 't', 'T'].includes(key)) {
      this.ctx.charArgCommand = key;
      this.ctx.state = 'CHAR_ARGUMENT';
      return { status: 'pending', buffer: [...this.ctx.buffer], expectedNext: 'character to find' };
    }

    // Motion binding
    const motionBinding = getBinding(key, mode);
    if (motionBinding && (motionBinding.isMotion || motionBinding.category === 'motion')) {
      const countStr = this.ctx.count > 0 ? `${this.ctx.count}` : '';
      const regStr = this.ctx.register ? `"${this.ctx.register}` : '';
      const seqKeys = `${regStr}${countStr}${op}${key}`;
      const desc = this.buildOpMotionDescription(op, motionBinding.description, this.ctx.count);
      const buf = [...this.ctx.buffer];
      this.ctx = this.fresh();
      return {
        status: 'complete',
        action: { keys: seqKeys, description: desc, category: 'operator' },
        buffer: buf,
      };
    }

    const buf = [...this.ctx.buffer];
    this.ctx = this.fresh();
    return { status: 'invalid', buffer: buf };
  }

  private handleOperatorCount(key: string, mode: VimMode): SequenceResult {
    // Continue accumulating digits
    if (/^[0-9]$/.test(key)) {
      return { status: 'pending', buffer: [...this.ctx.buffer], expectedNext: 'count/motion' };
    }

    // Delegate to operator handler for the actual motion/text-object
    this.ctx.state = 'OPERATOR';
    return this.handleOperator(key, mode);
  }

  private handleMotionOrTextObj(key: string, mode: VimMode): SequenceResult {
    // Previous key was 'i' or 'a', now we get the text-object character
    const bufLen = this.ctx.buffer.length;
    const prevKey = this.ctx.buffer[bufLen - 2]; // 'i' or 'a'
    const textObj = `${prevKey}${key}`;
    const op = this.ctx.pendingOperator!;

    const binding = getBinding(textObj, mode) ?? getBinding(textObj, 'normal');
    const countStr = this.ctx.count > 0 ? `${this.ctx.count}` : '';
    const regStr = this.ctx.register ? `"${this.ctx.register}` : '';
    const seqKeys = `${regStr}${countStr}${op}${textObj}`;
    const desc = binding?.description
      ? this.buildOpMotionDescription(op, binding.description, this.ctx.count)
      : `${this.getOperatorName(op)} ${textObj}`;
    const buf = [...this.ctx.buffer];
    this.ctx = this.fresh();
    return {
      status: 'complete',
      action: { keys: seqKeys, description: desc, category: 'operator' },
      buffer: buf,
    };
  }

  private handleGPrefix(key: string): SequenceResult {
    const cmd = G_PREFIX_COMMANDS[key];
    const buf = [...this.ctx.buffer];

    // If there's a pending operator and this is a g-prefix motion,
    // resolve as operator + g-motion
    if (this.ctx.pendingOperator && cmd) {
      const op = this.ctx.pendingOperator;
      const countStr = this.ctx.count > 0 ? `${this.ctx.count}` : '';
      const regStr = this.ctx.register ? `"${this.ctx.register}` : '';
      const seqKeys = `${regStr}${countStr}${op}g${key}`;
      const desc = this.buildOpMotionDescription(op, cmd.description, this.ctx.count);
      this.ctx = this.fresh();
      return {
        status: 'complete',
        action: { keys: seqKeys, description: desc, category: 'operator' },
        buffer: buf,
      };
    }

    this.ctx = this.fresh();
    if (cmd) {
      return {
        status: 'complete',
        action: { keys: `g${key}`, description: cmd.description, category: cmd.category },
        buffer: buf,
      };
    }
    return { status: 'invalid', buffer: buf };
  }

  private handleZPrefix(key: string): SequenceResult {
    const cmd = Z_PREFIX_COMMANDS[key];
    const buf = [...this.ctx.buffer];
    this.ctx = this.fresh();
    if (cmd) {
      return {
        status: 'complete',
        action: { keys: `z${key}`, description: cmd.description, category: cmd.category },
        buffer: buf,
      };
    }
    return { status: 'invalid', buffer: buf };
  }

  private handleCharArgument(key: string): SequenceResult {
    const cmd = this.ctx.charArgCommand!;
    const op = this.ctx.pendingOperator;
    const buf = [...this.ctx.buffer];

    const descriptions: Record<string, (char: string) => string> = {
      'f': (c) => `Find '${c}' forward on line`,
      'F': (c) => `Find '${c}' backward on line`,
      't': (c) => `Move before '${c}' forward on line`,
      'T': (c) => `Move before '${c}' backward on line`,
      'r': (c) => `Replace character with '${c}'`,
      'm': (c) => `Set mark '${c}'`,
      "'": (c) => `Jump to mark '${c}' line`,
      '`': (c) => `Jump to exact position of mark '${c}'`,
    };

    const categories: Record<string, ActionCategory> = {
      'f': 'motion', 'F': 'motion', 't': 'motion', 'T': 'motion',
      'r': 'editing', 'm': 'mark', "'": 'mark', '`': 'mark',
    };

    const charDesc = descriptions[cmd]?.(key) ?? `${cmd}${key}`;
    const cat = categories[cmd] ?? 'other';

    // If there's a pending operator (e.g., d + f + x), combine
    if (op) {
      const countStr = this.ctx.count > 0 ? `${this.ctx.count}` : '';
      const regStr = this.ctx.register ? `"${this.ctx.register}` : '';
      const seqKeys = `${regStr}${countStr}${op}${cmd}${key}`;
      const desc = this.buildOpMotionDescription(op, charDesc, this.ctx.count);
      this.ctx = this.fresh();
      return {
        status: 'complete',
        action: { keys: seqKeys, description: desc, category: 'operator' },
        buffer: buf,
      };
    }

    this.ctx = this.fresh();
    return {
      status: 'complete',
      action: { keys: `${cmd}${key}`, description: charDesc, category: cat },
      buffer: buf,
    };
  }

  private getDoubledOpDescription(op: string, count: number): string {
    const descs: Record<string, string> = {
      'd': count > 0 ? `Delete ${count} line${count > 1 ? 's' : ''}` : 'Delete line',
      'c': count > 0 ? `Change ${count} line${count > 1 ? 's' : ''}` : 'Change line',
      'y': count > 0 ? `Yank ${count} line${count > 1 ? 's' : ''}` : 'Yank line',
      '>': 'Indent line',
      '<': 'Dedent line',
      '=': 'Auto-indent line',
    };
    return descs[op] ?? `${op}${op} operation`;
  }

  private buildOpMotionDescription(op: string, motionDesc: string, count: number): string {
    const opNames: Record<string, string> = {
      'd': 'Delete', 'c': 'Change', 'y': 'Yank',
      '>': 'Indent', '<': 'Dedent', '=': 'Auto-indent', '~': 'Toggle case',
    };
    const opName = opNames[op] ?? op;
    const countStr = count > 0 ? ` (\u00d7${count})` : '';
    return `${opName}: ${motionDesc}${countStr}`;
  }

  private getOperatorName(op: string): string {
    const names: Record<string, string> = {
      'd': 'Delete', 'c': 'Change', 'y': 'Yank', '>': 'Indent', '<': 'Dedent',
    };
    return names[op] ?? op;
  }
}
