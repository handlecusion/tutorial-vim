import { describe, it, expect, beforeEach } from 'vitest';
import { SequenceEngine } from './SequenceEngine';

describe('SequenceEngine', () => {
  let engine: SequenceEngine;
  beforeEach(() => { engine = new SequenceEngine(); });

  // Test 1: Single motion key
  it('resolves single motion key j', () => {
    const result = engine.processKey('j', 'normal');
    expect(result.status).toBe('complete');
    if (result.status === 'complete') {
      expect(result.action.description).toContain('down');
    }
  });

  // Test 2: Single operator returns pending
  it('operator d returns pending', () => {
    const result = engine.processKey('d', 'normal');
    expect(result.status).toBe('pending');
  });

  // Test 3: Doubled operator dd
  it('dd resolves to delete line', () => {
    engine.processKey('d', 'normal');
    const result = engine.processKey('d', 'normal');
    expect(result.status).toBe('complete');
    if (result.status === 'complete') {
      expect(result.action.description.toLowerCase()).toContain('delete');
      expect(result.action.description.toLowerCase()).toContain('line');
    }
  });

  // Test 4: Count + motion
  it('5j resolves with count', () => {
    engine.processKey('5', 'normal');
    const result = engine.processKey('j', 'normal');
    expect(result.status).toBe('complete');
    if (result.status === 'complete') {
      expect(result.action.description).toContain('5');
    }
  });

  // Test 5: Count + doubled operator
  it('2dd deletes 2 lines', () => {
    engine.processKey('2', 'normal');
    engine.processKey('d', 'normal');
    const result = engine.processKey('d', 'normal');
    expect(result.status).toBe('complete');
    if (result.status === 'complete') {
      expect(result.action.description).toContain('2');
    }
  });

  // Test 6: Operator + motion
  it('dw deletes word forward', () => {
    engine.processKey('d', 'normal');
    const result = engine.processKey('w', 'normal');
    expect(result.status).toBe('complete');
    if (result.status === 'complete') {
      expect(result.action.category).toBe('operator');
    }
  });

  // Test 7: Operator + text-object (iw)
  it('ciw changes inner word', () => {
    engine.processKey('c', 'normal');
    engine.processKey('i', 'normal');
    const result = engine.processKey('w', 'normal');
    expect(result.status).toBe('complete');
    if (result.status === 'complete') {
      expect(result.action.keys).toContain('ciw');
    }
  });

  // Test 8: Operator + text-object with bracket (di")
  it('di" deletes inside double quotes', () => {
    engine.processKey('d', 'normal');
    engine.processKey('i', 'normal');
    const result = engine.processKey('"', 'normal');
    expect(result.status).toBe('complete');
    if (result.status === 'complete') {
      expect(result.action.keys).toContain('di"');
    }
  });

  // Test 9: Register prefix
  it('"ayy yanks line into register a', () => {
    engine.processKey('"', 'normal');
    engine.processKey('a', 'normal');
    engine.processKey('y', 'normal');
    const result = engine.processKey('y', 'normal');
    expect(result.status).toBe('complete');
    if (result.status === 'complete') {
      expect(result.action.keys).toContain('"a');
    }
  });

  // Test 10: Count + operator + motion
  it('d3w deletes 3 words', () => {
    engine.processKey('d', 'normal');
    engine.processKey('3', 'normal');
    const result = engine.processKey('w', 'normal');
    expect(result.status).toBe('complete');
  });

  // Test 11: g-prefix standalone (gg)
  it('gg goes to first line', () => {
    engine.processKey('g', 'normal');
    const result = engine.processKey('g', 'normal');
    expect(result.status).toBe('complete');
    if (result.status === 'complete') {
      expect(result.action.description.toLowerCase()).toContain('first line');
    }
  });

  // Test 12: g-prefix with char (gU)
  it('gU is uppercase operator', () => {
    engine.processKey('g', 'normal');
    const result = engine.processKey('U', 'normal');
    expect(result.status).toBe('complete');
    if (result.status === 'complete') {
      expect(result.action.description.toLowerCase()).toContain('uppercase');
    }
  });

  // Test 13: z-prefix zz
  it('zz centers cursor', () => {
    engine.processKey('z', 'normal');
    const result = engine.processKey('z', 'normal');
    expect(result.status).toBe('complete');
    if (result.status === 'complete') {
      expect(result.action.description.toLowerCase()).toContain('center');
    }
  });

  // Test 14: z-prefix zt
  it('zt scrolls to top', () => {
    engine.processKey('z', 'normal');
    const result = engine.processKey('t', 'normal');
    expect(result.status).toBe('complete');
    if (result.status === 'complete') {
      expect(result.action.description.toLowerCase()).toContain('top');
    }
  });

  // Test 15: Char-argument f
  it('fx finds character x forward', () => {
    engine.processKey('f', 'normal');
    const result = engine.processKey('x', 'normal');
    expect(result.status).toBe('complete');
    if (result.status === 'complete') {
      expect(result.action.keys).toBe('fx');
      expect(result.action.description).toContain('x');
    }
  });

  // Test 16: Char-argument r
  it('r! replaces char with !', () => {
    engine.processKey('r', 'normal');
    const result = engine.processKey('!', 'normal');
    expect(result.status).toBe('complete');
    if (result.status === 'complete') {
      expect(result.action.description).toContain('!');
    }
  });

  // Test 17: Mark m
  it('ma sets mark a', () => {
    engine.processKey('m', 'normal');
    const result = engine.processKey('a', 'normal');
    expect(result.status).toBe('complete');
    if (result.status === 'complete') {
      expect(result.action.description).toContain('mark');
      expect(result.action.description).toContain('a');
    }
  });

  // Test 18: 0 as motion in IDLE
  it('0 alone is go-to-line-start motion', () => {
    const result = engine.processKey('0', 'normal');
    expect(result.status).toBe('complete');
    if (result.status === 'complete') {
      expect(result.action.category).toBe('motion');
    }
  });

  // Test 19: 0 as count digit after 1
  it('0 after 1 is part of count (10)', () => {
    engine.processKey('1', 'normal');
    const result = engine.processKey('0', 'normal');
    expect(result.status).toBe('pending');
  });

  // Test 20: i in IDLE = mode-switch
  it('i in IDLE triggers mode-switch to insert', () => {
    const result = engine.processKey('i', 'normal');
    expect(result.status).toBe('mode-switch');
    if (result.status === 'mode-switch') {
      expect(result.targetMode).toBe('insert');
    }
  });

  // Test 21: i after operator = text-object prefix (NOT mode-switch)
  it('i after c operator is text-object prefix not mode-switch', () => {
    engine.processKey('c', 'normal');
    const result = engine.processKey('i', 'normal');
    expect(result.status).toBe('pending');
  });

  // Test 22: Invalid sequence
  it('dd in insert mode is invalid (no operators in insert)', () => {
    const result = engine.processKey('d', 'insert');
    expect(['complete', 'invalid']).toContain(result.status);
  });

  // Test 23: Escape resets state
  it('escape after d resets to normal mode', () => {
    engine.processKey('d', 'normal');
    const result = engine.processKey('escape', 'normal');
    expect(result.status).toBe('mode-switch');
    if (result.status === 'mode-switch') {
      expect(result.targetMode).toBe('normal');
    }
  });

  // Test 24: Buffer is returned in results
  it('buffer contains pressed keys', () => {
    engine.processKey('d', 'normal');
    const result = engine.processKey('w', 'normal');
    expect(result.buffer).toBeDefined();
  });
});
