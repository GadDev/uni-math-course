import {
  averageLength,
  encode,
  entropy,
  type Code,
} from './information-labs.ts';

type Localized = { fr: string; en: string };
type Option = { value: string; label: Localized };
type Numeric = { value: number; approximate: boolean };
type Step = {
  id: string;
  label: Localized;
  hint: Localized;
  expected: Numeric | string;
  options?: Option[];
};

const copy = (fr: string, en: string): Localized => ({ fr, en });
const option = (value: string, fr: string, en: string): Option => ({
  value,
  label: copy(fr, en),
});

type Challenge = {
  id: string;
  numerators: number[];
  denominator: number;
  allowZero: boolean;
  code?: Code;
  message?: string;
};

export const entropyChallenges: Challenge[] = [
  {
    id: 'L48-DIAG-01',
    numerators: [8, 4, 2, 1, 1],
    denominator: 16,
    allowZero: false,
    code: { x: '0', y: '100', z: '101', w: '1100', v: '1101' },
    message: 'xxyzwv',
  },
  {
    id: 'L48-DIAG-02',
    numerators: [2, 1],
    denominator: 3,
    allowZero: false,
    code: { x: '0', y: '1' },
    message: 'xxyy',
  },
  {
    id: 'L48-DIAG-03',
    numerators: [0, 1],
    denominator: 1,
    allowZero: true,
    code: { x: '0', y: '1' },
    message: 'yy',
  },
  {
    id: 'L48-DIAG-04',
    numerators: [2, 2, 1],
    denominator: 4,
    allowZero: false,
  },
  {
    id: 'L48-DIAG-05',
    numerators: [-1, 5],
    denominator: 4,
    allowZero: false,
  },
  {
    id: 'L48-DIAG-06',
    numerators: [1, 1, 1],
    denominator: 3,
    allowZero: false,
    code: { x: '00', y: '01', z: '10' },
    message: 'xyzx',
  },
];

export const symbols = 'xyzwv';

const bits = option('bits', 'bits', 'bits');
const perSymbol = option(
  'per-symbol',
  'bits par symbole source',
  'bits per source symbol',
);
const units = [bits, perSymbol, option('none', 'sans unité', 'unitless')];

export function entropySteps(challenge: Challenge): Step[] {
  const { numerators, denominator, allowZero, code, message } = challenge;
  const ps = numerators.map((n) => n / denominator);
  const total = numerators.reduce((a, b) => a + b, 0);
  const valid =
    total === denominator &&
    numerators.every((n) => (allowZero ? n >= 0 : n > 0) && n <= denominator);
  const steps: Step[] = [];

  function number(
    id: string,
    label: Localized,
    value: number,
    hint: Localized,
    approximate = false,
  ) {
    steps.push({ id, label, expected: { value, approximate }, hint });
  }

  function choice(
    id: string,
    label: Localized,
    expected: string,
    options: Option[],
    hint: Localized,
  ) {
    steps.push({ id, label, expected, options, hint });
  }

  number(
    'sum',
    copy('Somme des probabilités', 'Sum of probabilities'),
    total / denominator,
    copy(
      'Additionnez les numérateurs sur le dénominateur commun.',
      'Add the numerators over the common denominator.',
    ),
    denominator === 3 && total % denominator !== 0,
  );
  choice(
    'valid',
    copy('Distribution admissible ?', 'Valid distribution?'),
    valid ? 'yes' : 'no',
    [option('yes', 'Oui', 'Yes'), option('no', 'Non', 'No')],
    copy(
      allowZero
        ? 'Vérifiez 0 ≤ pᵢ ≤ 1 et la somme égale à 1.'
        : 'Vérifiez 0 < pᵢ ≤ 1 et la somme égale à 1.',
      allowZero
        ? 'Check 0 ≤ pᵢ ≤ 1 and sum equal to 1.'
        : 'Check 0 < pᵢ ≤ 1 and sum equal to 1.',
    ),
  );
  if (!valid) return steps;

  choice(
    'base',
    copy('Base du logarithme pour les bits', 'Logarithm base for bits'),
    '2',
    [option('2', '2', '2'), option('e', 'e', 'e'), option('10', '10', '10')],
    copy(
      'Un événement de probabilité 1/2 porte un bit.',
      'An event of probability 1/2 carries one bit.',
    ),
  );

  const approximate = denominator === 3;
  for (const [i, p] of ps.entries()) {
    const s = symbols[i]!;
    if (p === 0) {
      choice(
        'log-' + s,
        copy('log₂(p) pour ' + s, 'log₂(p) for ' + s),
        'undefined',
        [
          option('0', '0', '0'),
          option('undefined', 'Non défini', 'Undefined'),
          option('-1', '−1', '−1'),
        ],
        copy(
          'Le logarithme de zéro n’est pas défini.',
          'The logarithm of zero is undefined.',
        ),
      );
      choice(
        'info-' + s,
        copy(
          'Information propre I(' + s + ')',
          'Self-information I(' + s + ')',
        ),
        'undefined',
        [
          option('0', '0 bit', '0 bits'),
          option(
            'undefined',
            'Non définie (limite +∞)',
            'Undefined (limit +∞)',
          ),
          option('1', '1 bit', '1 bit'),
        ],
        copy(
          'Ne confondez pas la limite de la surprise avec sa contribution pondérée.',
          'Do not confuse the limit of self-information with its weighted contribution.',
        ),
      );
    } else {
      number(
        'log-' + s,
        copy('log₂(p) pour ' + s, 'log₂(p) for ' + s),
        Math.log2(p),
        copy(
          'Cherchez l’exposant de 2 ; pour p < 1, il est négatif.',
          'Find the exponent of 2; for p < 1, it is negative.',
        ),
        approximate,
      );
      number(
        'info-' + s,
        copy(
          'Information propre I(' + s + ')',
          'Self-information I(' + s + ')',
        ),
        -Math.log2(p),
        copy(
          'I(s) = −log₂(p). Changez le signe du logarithme.',
          'I(s) = −log₂(p). Reverse the sign of the logarithm.',
        ),
        approximate,
      );
    }
    number(
      'weighted-' + s,
      copy('Contribution pI(' + s + ')', 'Contribution pI(' + s + ')'),
      p === 0 ? 0 : -p * Math.log2(p),
      p === 0
        ? copy(
            'Utilisez la limite de −p log₂(p), qui vaut 0.',
            'Use the limit of −p log₂(p), which is 0.',
          )
        : copy(
            'Multipliez la surprise non arrondie par la probabilité.',
            'Multiply the unrounded self-information by its probability.',
          ),
      approximate,
    );
  }

  choice(
    'info-unit',
    copy('Unité de I(s) pour p(s) > 0', 'Unit of I(s) for p(s) > 0'),
    'bits',
    units,
    copy(
      'I(s) mesure la surprise d’un événement individuel.',
      'I(s) measures the surprise of an individual event.',
    ),
  );
  number(
    'entropy',
    copy('Entropie H(S)', 'Entropy H(S)'),
    entropy(ps)!,
    copy(
      'Additionnez les contributions pondérées, pas les surprises seules. Gardez les valeurs non arrondies.',
      'Sum the weighted contributions, not the self-information values alone. Keep unrounded values.',
    ),
    approximate,
  );
  choice(
    'entropy-unit',
    copy('Unité de H(S)', 'Unit of H(S)'),
    'per-symbol',
    units,
    copy(
      'H est une moyenne par symbole source.',
      'H is a mean per source symbol.',
    ),
  );
  if (code && message) {
    number(
      'length',
      copy('Longueur moyenne L(c)', 'Mean code length L(c)'),
      averageLength(
        ps,
        Object.values(code).map((w) => w.length),
      ),
      copy(
        'Pondérez les longueurs des mots codes, pas les logarithmes.',
        'Weight the codeword lengths, not the logarithms.',
      ),
    );
    choice(
      'length-unit',
      copy('Unité de L(c)', 'Unit of L(c)'),
      'per-symbol',
      units,
      copy(
        'L est une moyenne pondérée par symbole source.',
        'L is a weighted mean per source symbol.',
      ),
    );
    number(
      'message-length',
      copy('Longueur codée du message', 'Encoded message length'),
      encode(message, code)!.length,
      copy(
        'Additionnez les longueurs de chaque occurrence du message, sans pondération probabiliste.',
        'Add the lengths of each occurrence in the message, without probability weighting.',
      ),
    );
    choice(
      'message-unit',
      copy('Unité de la longueur du message', 'Unit of message length'),
      'bits',
      units,
      copy(
        'Un message particulier a un nombre total de bits, pas une moyenne.',
        'A particular message has a total bit count, not a mean.',
      ),
    );
  }
  return steps;
}

/** Bounded scalar input: decimal comma/point, integer or fraction. */
export function parseEntropyNumber(raw: string): number | null {
  if (raw.length > 40) return null;
  const value = raw.trim().replace(/−/g, '-').replace(',', '.');
  const fraction = /^([+-]?\d{1,8})\s*\/\s*([+-]?\d{1,8})$/.exec(value);
  if (fraction) {
    const d = Number(fraction[2]);
    return d === 0 ? null : Number(fraction[1]) / d;
  }
  if (!/^[+-]?\d{1,8}(?:\.\d{1,12})?$/.test(value)) return null;
  return Number(value);
}

export function checkEntropyStep(
  step: Step,
  raw: string,
): 'correct' | 'different' | 'format' {
  if (typeof step.expected === 'string') {
    if (!step.options?.some((o) => o.value === raw)) return 'format';
    return raw === step.expected ? 'correct' : 'different';
  }
  const value = parseEntropyNumber(raw);
  if (value === null) return 'format';
  const expected = step.expected.value;
  // Accept exact numeric equality for dyadic fixtures. Non-dyadic log steps
  // accept the correctly rounded four-place result or more precise input.
  const equal = step.expected.approximate
    ? Math.abs(value - expected) < 0.00005 + 1e-12
    : value === expected;
  return equal ? 'correct' : 'different';
}

export function showEntropyStep(step: Step, locale: 'fr' | 'en'): string {
  if (typeof step.expected === 'string')
    return step.options!.find((o) => o.value === step.expected)!.label[locale];
  const value = step.expected.value === 0 ? 0 : step.expected.value;
  return (
    (step.expected.approximate ? '≈ ' : '') +
    value.toLocaleString(locale, { maximumFractionDigits: 4 })
  );
}
