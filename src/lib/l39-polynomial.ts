// Bounded exact integer-polynomial syntax for a public teaching workshop.
// No eval, sampling, arbitrary functions, private exercise imports or division.
type Polynomial = bigint[];

function trim(p: Polynomial): Polynomial {
  const limit = 10n ** 40n;
  if (p.some((c) => c > limit || c < -limit))
    throw new RangeError('coefficient');
  while (p.length > 1 && p.at(-1) === 0n) p.pop();
  return p;
}

function add(a: Polynomial, b: Polynomial): Polynomial {
  return trim(
    Array.from(
      { length: Math.max(a.length, b.length) },
      (_, i) => (a[i] ?? 0n) + (b[i] ?? 0n),
    ),
  );
}

function negate(p: Polynomial): Polynomial {
  return p.map((c) => -c);
}

function multiply(a: Polynomial, b: Polynomial): Polynomial {
  if (a.length + b.length > 14) throw new RangeError('degree');
  const result = Array<bigint>(a.length + b.length - 1).fill(0n);
  for (const [i, x] of a.entries())
    for (const [j, y] of b.entries()) result[i + j]! += x * y;
  return trim(result);
}

export function parsePolynomial(raw: string): Polynomial | null {
  if (typeof raw !== 'string' || raw.length > 100 || /\d\s+\d/.test(raw))
    return null;
  const input = raw
    .replace(/−/g, '-')
    .replace(/[×·]/g, '*')
    .replace(/²/g, '^2')
    .replace(/³/g, '^3')
    .replace(/\s/g, '');
  const tokens = input.match(/\d+|[x()+*^-]/g) ?? [];
  if (!tokens.length || tokens.join('') !== input || tokens.length > 64)
    return null;
  let i = 0;
  let depth = 0;
  const peek = () => tokens[i];
  const take = () => tokens[i++];

  function primary(): Polynomial {
    const token = take();
    if (token === 'x') return [0n, 1n];
    if (token && /^\d{1,6}$/.test(token)) return [BigInt(token)];
    if (token === '(' && depth < 8) {
      depth++;
      const p = expression();
      if (take() !== ')') throw new SyntaxError('parenthesis');
      depth--;
      return p;
    }
    throw new SyntaxError('term');
  }

  function power(): Polynomial {
    const p = primary();
    if (peek() !== '^') return p;
    take();
    const exponent = take();
    if (!exponent || !/^[0-6]$/.test(exponent))
      throw new SyntaxError('exponent');
    // Exclude the ambiguous 0^0 even for a constant zero polynomial.
    if (exponent === '0' && p.length === 1 && p[0] === 0n)
      throw new SyntaxError('zero power');
    let result = [1n];
    for (let k = 0; k < Number(exponent); k++)
      result = multiply(result, p);
    return result;
  }

  function signed(): Polynomial {
    if (peek() === '+' || peek() === '-') {
      const sign = take();
      const p = power();
      return sign === '-' ? negate(p) : p;
    }
    return power();
  }

  function product(): Polynomial {
    let p = signed();
    while (true) {
      const token = peek();
      if (token === '*') {
        take();
        p = multiply(p, signed());
      } else if (token === 'x' || token === '(') {
        p = multiply(p, power());
      } else {
        return p;
      }
    }
  }

  function expression(): Polynomial {
    let p = product();
    while (peek() === '+' || peek() === '-') {
      const sign = take();
      const next = product();
      p = add(p, sign === '-' ? negate(next) : next);
    }
    return p;
  }

  try {
    const p = expression();
    return i === tokens.length ? p : null;
  } catch {
    return null;
  }
}

export function comparePolynomial(
  raw: string,
  expected: string,
): 'correct' | 'different' | 'format' {
  const actual = parsePolynomial(raw);
  if (!actual) return 'format';
  const target = parsePolynomial(expected);
  if (!target) throw new Error('Invalid authored polynomial');
  return actual.length === target.length &&
    actual.every((c, i) => c === target[i])
    ? 'correct'
    : 'different';
}
