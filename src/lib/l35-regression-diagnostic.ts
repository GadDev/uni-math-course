import { rational, type Rational } from './algebra-methods.ts';

type Localized = { fr: string; en: string };
type Point = { x: number; y: number };
type Step = {
  id: string;
  label: Localized;
  hint: Localized;
  expected: Rational | 'nonunique';
  row?: number;
};

const copy = (fr: string, en: string): Localized => ({ fr, en });
const integer = (n: number) => rational(n, 1);
const add = (a: Rational, b: Rational) =>
  rational(
    a.numerator * b.denominator + b.numerator * a.denominator,
    a.denominator * b.denominator,
  );
const subtract = (a: Rational, b: Rational) =>
  add(a, rational(-b.numerator, b.denominator));
const multiply = (a: Rational, b: Rational) =>
  rational(a.numerator * b.numerator, a.denominator * b.denominator);
const divide = (a: Rational, b: Rational) =>
  rational(a.numerator * b.denominator, a.denominator * b.numerator);
const sum = (values: Rational[]) => values.reduce(add, integer(0));

export const regressionChallenges = [
  {
    id: 'L35-DIAG-01',
    points: [
      { x: 1, y: 2 },
      { x: 2, y: 5 },
      { x: 3, y: 4 },
    ],
    predictAt: 4,
  },
  {
    id: 'L35-DIAG-02',
    points: [
      { x: 0, y: 5 },
      { x: 2, y: 2 },
      { x: 4, y: 1 },
    ],
    predictAt: 3,
  },
  {
    id: 'L35-DIAG-03',
    points: [
      { x: 1, y: 4 },
      { x: 2, y: 4 },
      { x: 3, y: 4 },
    ],
    predictAt: 2,
  },
  {
    id: 'L35-DIAG-04',
    points: [
      { x: 2, y: 1 },
      { x: 2, y: 3 },
      { x: 2, y: 5 },
    ],
    predictAt: 2,
  },
];

/** Exact centred sums for the small integer datasets in this public workshop.
 * Bounds keep every intermediate safely within Number's integer precision. */
export function regressionSteps(points: Point[], predictAt: number): Step[] {
  if (
    points.length < 1 ||
    points.length > 4 ||
    ![predictAt, ...points.flatMap(({ x, y }) => [x, y])].every(
      (n) => Number.isInteger(n) && Math.abs(n) <= 10,
    )
  )
    throw new RangeError('Workshop requires small integer data');

  const n = points.length;
  const meanX = rational(
    points.reduce((s, p) => s + p.x, 0),
    n,
  );
  const meanY = rational(
    points.reduce((s, p) => s + p.y, 0),
    n,
  );
  const rows = points.map(({ x, y }) => {
    const dx = subtract(integer(x), meanX);
    const dy = subtract(integer(y), meanY);
    return { dx, dy, xx: multiply(dx, dx), xy: multiply(dx, dy) };
  });
  const xx = sum(rows.map((row) => row.xx));
  const xy = sum(rows.map((row) => row.xy));
  const steps: Step[] = [];
  function put(
    id: string,
    label: Localized,
    expected: Step['expected'],
    hint: Localized,
    row?: number,
  ) {
    steps.push({ id, label, expected, hint, row });
  }
  put(
    'mean-x',
    copy('Moyenne x̄', 'Mean x̄'),
    meanX,
    copy(
      'Additionnez les xᵢ puis divisez par n.',
      'Add the xᵢ, then divide by n.',
    ),
  );
  put(
    'mean-y',
    copy('Moyenne ȳ', 'Mean ȳ'),
    meanY,
    copy(
      'Additionnez les yᵢ puis divisez par n.',
      'Add the yᵢ, then divide by n.',
    ),
  );
  for (const [i, row] of rows.entries()) {
    const label = (name: string) =>
      copy('Ligne ' + (i + 1) + ' : ' + name, 'Row ' + (i + 1) + ': ' + name);
    put(
      'dx-' + i,
      label('xᵢ − x̄'),
      row.dx,
      copy(
        'Soustrayez x̄ de xᵢ, en gardant le signe.',
        'Subtract x̄ from xᵢ, keeping the sign.',
      ),
      i,
    );
    put(
      'dy-' + i,
      label('yᵢ − ȳ'),
      row.dy,
      copy(
        'Soustrayez ȳ de yᵢ, en gardant le signe.',
        'Subtract ȳ from yᵢ, keeping the sign.',
      ),
      i,
    );
    put(
      'xx-' + i,
      label('(xᵢ − x̄)²'),
      row.xx,
      copy(
        'Élevez l’écart en x au carré : le résultat est non négatif.',
        'Square the x deviation: the result is nonnegative.',
      ),
      i,
    );
    put(
      'xy-' + i,
      label('(xᵢ − x̄)(yᵢ − ȳ)'),
      row.xy,
      copy(
        'Multipliez les deux écarts de cette même ligne, avec leurs signes.',
        'Multiply the two deviations in this same row, including their signs.',
      ),
      i,
    );
  }
  put(
    'sxx',
    copy('Somme Sxx', 'Sum Sxx'),
    xx,
    copy(
      'Additionnez seulement la colonne des carrés en x, sans diviser par n.',
      'Add only the squared x deviations, without dividing by n.',
    ),
  );
  put(
    'sxy',
    copy('Somme Sxy', 'Sum Sxy'),
    xy,
    copy(
      'Additionnez la colonne des produits signés, sans diviser par n.',
      'Add the signed product column, without dividing by n.',
    ),
  );
  const degenerate = xx.numerator === 0;
  const m = degenerate ? integer(1) : divide(xy, xx);
  if (degenerate) {
    put(
      'slope-kind',
      copy('Pente : unique ou non unique ?', 'Slope: unique or nonunique?'),
      'nonunique',
      copy(
        'Si Sxx = 0, la formule ne définit pas de pente. Examinez les abscisses.',
        'If Sxx = 0, the formula does not define a slope. Examine the x values.',
      ),
    );
  } else {
    put(
      'slope',
      copy('Pente m', 'Slope m'),
      m,
      copy(
        'Utilisez m = Sxy / Sxx, sans arrondir.',
        'Use m = Sxy / Sxx, without rounding.',
      ),
    );
  }
  const p = subtract(meanY, multiply(m, meanX));
  put(
    'intercept',
    degenerate
      ? copy('Pour m = 1, calculer p', 'For m = 1, calculate p')
      : copy('Ordonnée à l’origine p', 'Intercept p'),
    p,
    copy(
      'Utilisez p = ȳ − mx̄. Attention au signe de m.',
      'Use p = ȳ − mx̄. Check the sign of m.',
    ),
  );
  const prediction = (x: Rational) => add(multiply(m, x), p);
  put(
    'mean-check',
    copy('Contrôle ŷ(x̄)', 'Check ŷ(x̄)'),
    prediction(meanX),
    copy(
      'Remplacez x par x̄ dans la droite calculée.',
      'Substitute x̄ into your fitted line.',
    ),
  );
  const residuals = points.map(({ x, y }) =>
    subtract(integer(y), prediction(integer(x))),
  );
  for (const [i, residual] of residuals.entries()) {
    put(
      'residual-' + i,
      copy('Résidu e de la ligne ' + (i + 1), 'Residual e of row ' + (i + 1)),
      residual,
      copy(
        'Calculez yᵢ − ŷᵢ, et non l’inverse.',
        'Compute yᵢ − ŷᵢ, not the reverse.',
      ),
      i,
    );
  }
  put(
    'loss',
    copy('Perte S = Σeᵢ²', 'Loss S = Σeᵢ²'),
    sum(residuals.map((e) => multiply(e, e))),
    copy(
      'Élevez chaque résidu au carré avant de les additionner.',
      'Square each residual before summing them.',
    ),
  );
  put(
    'prediction',
    copy('Prédiction en x = ' + predictAt, 'Prediction at x = ' + predictAt),
    prediction(integer(predictAt)),
    copy(
      'Remplacez x par la valeur demandée dans mx + p.',
      'Substitute the requested x into mx + p.',
    ),
  );
  return steps;
}

/** Exact bounded integer/fraction/decimal syntax, no approximate equality. */
export function parseRegressionNumber(raw: string): Rational | null {
  if (raw.length > 40) return null;
  const value = raw
    .trim()
    .replace(/−/g, '-')
    .replace(/\s*\/\s*/g, '/');
  const match = /^([+-]?\d{1,6})(?:\/([+-]?\d{1,6})|[.,](\d{1,6}))?$/.exec(
    value,
  );
  if (!match) return null;
  if (match[2]) {
    const d = Number(match[2]);
    return d === 0 ? null : rational(Number(match[1]), d);
  }
  if (match[3]) {
    const d = 10 ** match[3].length;
    const sign = match[1]!.startsWith('-') ? -1 : 1;
    return rational(Number(match[1]) * d + sign * Number(match[3]), d);
  }
  return integer(Number(match[1]));
}

export function checkRegressionStep(
  step: Step,
  raw: string,
): 'correct' | 'different' | 'format' {
  if (step.expected === 'nonunique') {
    const value = raw.trim().toLowerCase().replace(/[\s-]/g, '');
    if (value === 'nonunique' || value === 'notunique') return 'correct';
    if (value === 'unique' || parseRegressionNumber(raw)) return 'different';
    return 'format';
  }
  const value = parseRegressionNumber(raw);
  if (!value) return 'format';
  return value.numerator === step.expected.numerator &&
    value.denominator === step.expected.denominator
    ? 'correct'
    : 'different';
}

export function displayRational(value: Rational): string {
  return value.denominator === 1
    ? String(value.numerator)
    : value.numerator + '/' + value.denominator;
}
