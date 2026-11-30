// Public affine-condition workshop. Exact arithmetic; no private bank imports.
type Relation = '=' | '<' | '>' | '≤' | '≥';
type Fraction = { n: bigint; d: bigint };
type Affine = { a: Fraction; b: Fraction };
type Condition = { left: Affine; right: Affine; relation: Relation };

const zero = { n: 0n, d: 1n };
const one = { n: 1n, d: 1n };
const add = (a: Fraction, b: Fraction): Fraction => ({
  n: a.n * b.d + b.n * a.d,
  d: a.d * b.d,
});
const neg = (a: Fraction): Fraction => ({ n: -a.n, d: a.d });
const sub = (a: Fraction, b: Fraction) => add(a, neg(b));
const equal = (a: Fraction, b: Fraction) => a.n * b.d === b.n * a.d;
const reverse: Record<Relation, Relation> = {
  '=': '=',
  '<': '>',
  '>': '<',
  '≤': '≥',
  '≥': '≤',
};

function fraction(value: string): Fraction | null {
  const match = /^(\d{1,5})(?:\/(\d{1,5})|[.,](\d{1,5}))?$/.exec(value);
  if (!match) return null;
  const n = BigInt(match[1]!);
  if (match[3]) {
    const d = 10n ** BigInt(match[3].length);
    return { n: n * d + BigInt(match[3]), d };
  }
  const d = BigInt(match[2] ?? '1');
  return d === 0n ? null : { n, d };
}

/** Sum of signed rational multiples of x and constants; no parentheses,
 * variable denominator, powers, arbitrary expressions or evaluation. */
function affine(value: string): Affine | null {
  const terms = value.match(/[+-]?[^+-]+/g);
  if (!terms || terms.join('') !== value || terms.length > 12) return null;
  let a = zero;
  let b = zero;
  for (const term of terms) {
    const negative = term.startsWith('-');
    const body = term.replace(/^[+-]/, '');
    const variable = body.endsWith('x');
    const coefficient = variable ? body.slice(0, -1) : body;
    const magnitude =
      variable && coefficient === '' ? one : fraction(coefficient);
    if (!magnitude) return null;
    const signed = negative ? neg(magnitude) : magnitude;
    if (variable) a = add(a, signed);
    else b = add(b, signed);
  }
  return { a, b };
}

export function parseCondition(raw: string): Condition | null {
  if (typeof raw !== 'string' || raw.length > 100) return null;
  const value = raw
    .replace(/\s/g, '')
    .replace(/−/g, '-')
    .replace(/<=/g, '≤')
    .replace(/>=/g, '≥');
  const match = /^([^=<>≤≥]+)([=<>≤≥])([^=<>≤≥]+)$/.exec(value);
  if (!match) return null;
  const left = affine(match[1]!);
  const right = affine(match[3]!);
  return left && right
    ? { left, right, relation: match[2] as Relation }
    : null;
}

type Solution =
  | { kind: 'all' | 'none' }
  | { kind: 'root'; relation: Relation; bound: Fraction };

function solution(condition: Condition): Solution {
  const a = sub(condition.left.a, condition.right.a);
  const b = sub(condition.right.b, condition.left.b);
  if (a.n === 0n) {
    const sign = b.n;
    const truth = {
      '=': sign === 0n,
      '<': sign > 0n,
      '>': sign < 0n,
      '≤': sign >= 0n,
      '≥': sign <= 0n,
    }[condition.relation];
    return { kind: truth ? 'all' : 'none' };
  }
  const sign = a.n < 0n ? -1n : 1n;
  return {
    kind: 'root',
    relation:
      sign < 0n ? reverse[condition.relation] : condition.relation,
    bound: { n: sign * b.n * a.d, d: sign * b.d * a.n },
  };
}

export const equationChallenges = [
  { id: 'L24-DIAG-01', original: '4x + 3 = 2x + 10' },
  { id: 'L24-DIAG-02', original: '-3x + 5 ≥ 11' },
  { id: 'L24-DIAG-03', original: '2x + 3 = 2x + 3' },
  { id: 'L24-DIAG-04', original: '2x + 3 = 2x + 4' },
] as const;

export type Verdict =
  | { correct: true; finished: boolean }
  | {
      correct: false;
      reason: 'format' | 'boundary' | 'direction' | 'non-equivalent';
    };

/** Check the first submitted change in solution set, not the student's
 * unobserved operation. All conditions have the fixed domain R. */
export function checkEquationStep(
  previous: string,
  proposed: string,
): Verdict {
  const before = parseCondition(previous);
  const after = parseCondition(proposed);
  if (!before || !after) return { correct: false, reason: 'format' };
  const old = solution(before);
  const next = solution(after);
  if (old.kind === 'root' && next.kind === 'root') {
    if (!equal(old.bound, next.bound))
      return { correct: false, reason: 'non-equivalent' };
    if (old.relation !== next.relation) {
      const strict = (r: Relation) => r === '<' || r === '>';
      const inclusive = (r: Relation) => r === '≤' || r === '≥';
      const sameDirection =
        (old.relation === '<' || old.relation === '≤') ===
        (next.relation === '<' || next.relation === '≤');
      if (old.relation === '=' || next.relation === '=')
        return { correct: false, reason: 'non-equivalent' };
      return {
        correct: false,
        reason:
          sameDirection &&
          (strict(old.relation) !== strict(next.relation) ||
            inclusive(old.relation) !== inclusive(next.relation))
            ? 'boundary'
            : 'direction',
      };
    }
  } else if (old.kind !== next.kind) {
    return { correct: false, reason: 'non-equivalent' };
  }
  // Accept equivalent rearrangements on either side. Completion requires an
  // isolated x or a constant condition with no variable on either side.
  const isolated = (side: Affine, other: Affine) =>
    equal(side.a, one) && side.b.n === 0n && other.a.n === 0n;
  const finished =
    next.kind === 'root'
      ? isolated(after.left, after.right) ||
        isolated(after.right, after.left)
      : after.left.a.n === 0n && after.right.a.n === 0n;
  return { correct: true, finished };
}

export function checkSolutionSet(
  original: string,
  answer: 'all' | 'none',
): boolean {
  const condition = parseCondition(original);
  return condition !== null && solution(condition).kind === answer;
}
