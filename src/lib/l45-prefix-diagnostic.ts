import { encode, isPrefixFree, type Code } from './information-labs.ts';

export const construction = [
  { symbol: 'x', length: 1 },
  { symbol: 'y', length: 2 },
  { symbol: 'z', length: 3 },
  { symbol: 'w', length: 3 },
] as const;

export type Insertion =
  | { ok: true }
  | {
      ok: false;
      reason: 'format' | 'length' | 'duplicate' | 'ancestor' | 'descendant';
      symbol?: string;
      word?: string;
    };

/** Check the proposed leaf against the already accepted leaves, in order. */
export function checkInsertion(
  accepted: Code,
  length: number,
  raw: string,
): Insertion {
  const word = raw.trim();
  if (!/^[01]{1,3}$/.test(word)) return { ok: false, reason: 'format' };
  if (word.length !== length) return { ok: false, reason: 'length' };
  for (const [symbol, previous] of Object.entries(accepted)) {
    if (word === previous)
      return { ok: false, reason: 'duplicate', symbol, word: previous };
    if (word.startsWith(previous))
      return { ok: false, reason: 'ancestor', symbol, word: previous };
    if (previous.startsWith(word))
      return { ok: false, reason: 'descendant', symbol, word: previous };
  }
  return { ok: true };
}

export const classification = [
  {
    id: 'L45-DIAG-02',
    code: { x: '0', y: '10', z: '100' },
    unique: false,
    proof: 'collision',
  },
  {
    id: 'L45-DIAG-03',
    code: { x: '1', y: '10', z: '100' },
    unique: true,
    proof: 'ones',
  },
  {
    id: 'L45-DIAG-04',
    code: { x: '1', y: '00', z: '01' },
    unique: true,
    proof: 'leaves',
  },
] as const;

/** A witness is a pair of different source words, not just two codewords
 * sharing a prefix. Reuse the public encoder to compare complete strings. */
export function checkWitness(
  code: Code,
  raw: string,
): 'correct' | 'format' | 'same-message' | 'different-bits' {
  const match = /^\s*([xyz]{1,12})\s*\/\s*([xyz]{1,12})\s*$/.exec(raw);
  if (!match) return 'format';
  const u = match[1]!;
  const v = match[2]!;
  if (u === v) return 'same-message';
  const a = encode(u, code);
  const b = encode(v, code);
  return a !== null && b !== null && a === b ? 'correct' : 'different-bits';
}

export function checkClassification(
  index: number,
  stage: 'prefix' | 'unique' | 'witness' | 'proof',
  answer: string,
): boolean {
  const task = classification[index];
  if (!task) return false;
  if (stage === 'prefix')
    return answer === (isPrefixFree(task.code) ? 'yes' : 'no');
  if (stage === 'unique') return answer === (task.unique ? 'yes' : 'no');
  if (stage === 'witness')
    return !task.unique && checkWitness(task.code, answer) === 'correct';
  return task.unique && answer === task.proof;
}
