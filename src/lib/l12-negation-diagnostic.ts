// Public, unscored L12 workshop. No imports from the private exercise bank.
type Localized = { fr: string; en: string };
type Bound = { q: '∀' | '∃'; variable: 'x' | 'y'; domain: string };
type Relation = '>' | '<' | '≥' | '≤';
type Atom = { left: string; sign: Relation; right: string };
type Case = {
  id: string;
  bounds: Bound[];
  domainNote: string;
  connector: '⇒' | '∧';
  atoms: [Atom, Atom];
  evidence: Localized;
  proof: Localized;
  witness: (x: number) => boolean;
};
export const negationCases: Case[] = [
  {
    id: 'L12-DIAG-01',
    bounds: [{ q: '∀', variable: 'x', domain: 'ℝ' }],
    domainNote: 'x ∈ ℝ',
    connector: '⇒',
    atoms: [
      { left: 'x²', sign: '≥', right: '4' },
      { left: 'x', sign: '>', right: '2' },
    ],
    evidence: {
      fr: 'Donnez un témoin de la négation (un réel x).',
      en: 'Give a witness for the negation (a real number x).',
    },
    proof: {
      fr: 'Par exemple, x = 2 vérifie x² ≥ 4 et x ≤ 2. Il réfute l’assertion universelle.',
      en: 'For example, x = 2 satisfies x² ≥ 4 and x ≤ 2. It refutes the universal statement.',
    },
    witness: (x) => x <= -2 || x === 2,
  },
  {
    id: 'L12-DIAG-02',
    bounds: [{ q: '∃', variable: 'x', domain: 'ℤ' }],
    domainNote: 'x ∈ ℤ',
    connector: '∧',
    atoms: [
      { left: 'x', sign: '>', right: '1' },
      { left: 'x', sign: '≤', right: '3' },
    ],
    evidence: {
      fr: 'Donnez un témoin entier de l’assertion initiale, qui réfute sa négation.',
      en: 'Give an integer witness of the original statement, refuting its negation.',
    },
    proof: {
      fr: 'x = 2 ou x = 3 rend l’originale vraie et la négation universelle fausse.',
      en: 'x = 2 or x = 3 makes the original true and the universal negation false.',
    },
    witness: (x) => Number.isInteger(x) && x > 1 && x <= 3,
  },
  {
    id: 'L12-DIAG-03',
    bounds: [
      { q: '∀', variable: 'x', domain: 'X' },
      { q: '∃', variable: 'y', domain: 'Y' },
    ],
    domainNote: 'X = {0, 1, 2}, Y = {1, 2}',
    connector: '∧',
    atoms: [
      { left: 'y', sign: '>', right: 'x' },
      { left: 'y', sign: '≤', right: 'x + 1' },
    ],
    evidence: {
      fr: 'Donnez un x de X qui vérifie la négation pour chaque y de Y.',
      en: 'Give an x in X satisfying the negation for every y in Y.',
    },
    proof: {
      fr: 'Pour x = 2, les deux y de Y vérifient y ≤ x. Aucun y ne vérifie la condition initiale. Un seul y ne suffirait pas à prouver la partie universelle.',
      en: 'For x = 2, both y in Y satisfy y ≤ x. No y satisfies the original condition. One y alone would not prove the universal part.',
    },
    witness: (x) =>
      [0, 1, 2].includes(x) && [1, 2].every((y) => y <= x || y > x + 1),
  },
];

export const negationStages = [
  'prefix',
  'predicate',
  'first-sign',
  'second-sign',
  'witness',
] as const;
export type Stage = (typeof negationStages)[number];
type ErrorCode =
  | 'format'
  | 'quantifier-order'
  | 'domain'
  | 'quantifier-swap'
  | 'connective'
  | 'scope'
  | 'boundary'
  | 'evidence';
export type Verdict =
  | { correct: true }
  | { correct: false; code: ErrorCode; feedback: Localized };

const fail = (code: ErrorCode, fr: string, en: string): Verdict => ({
  correct: false,
  code,
  feedback: { fr, en },
});
const ok: Verdict = { correct: true };
const flipped = (q: Bound['q']) => (q === '∀' ? '∃' : '∀');
const opposite: Record<Relation, Relation> = {
  '>': '≤',
  '<': '≥',
  '≥': '<',
  '≤': '>',
};

function signs(task: Case): [Relation, Relation] {
  return [
    task.connector === '⇒'
      ? task.atoms[0].sign
      : opposite[task.atoms[0].sign],
    opposite[task.atoms[1].sign],
  ];
}

export function prefixText(task: Case, negate = false): string {
  return task.bounds
    .map(
      ({ q, variable, domain }) =>
        (negate ? flipped(q) : q) + variable + ' ∈ ' + domain,
    )
    .join('  ');
}

export function atomText(atom: Atom, sign = atom.sign): string {
  return atom.left + ' ' + sign + ' ' + atom.right;
}

export function predicateText(task: Case, negate = false): string {
  const [a, b] = negate ? signs(task) : task.atoms.map((atom) => atom.sign);
  const connector = negate
    ? task.connector === '⇒'
      ? '∧'
      : '∨'
    : task.connector;
  return (
    '(' +
    atomText(task.atoms[0], a) +
    ') ' +
    connector +
    ' (' +
    atomText(task.atoms[1], b) +
    ')'
  );
}

function parsePrefix(raw: string): Bound[] | null {
  const input = raw
    .replace(/forall/gi, '∀')
    .replace(/exists/gi, '∃')
    .replace(/in/gi, '∈')
    .replace(/R/g, 'ℝ')
    .replace(/Z/g, 'ℤ')
    .replace(/\s|,/g, '');
  const pattern = /([∀∃])([xy])∈([ℝℤXY])/g;
  const matches = [...input.matchAll(pattern)];
  if (!matches.length || matches.map((m) => m[0]).join('') !== input)
    return null;
  return matches.map((m) => ({
    q: m[1] as Bound['q'],
    variable: m[2] as Bound['variable'],
    domain: m[3]!,
  }));
}

/** Bounded construction, not a general symbolic equivalence checker. */
export function checkNegationStep(
  task: Case,
  stage: Stage,
  raw: string,
): Verdict {
  if (typeof raw !== 'string' || !raw.trim() || raw.length > 120)
    return fail(
      'format',
      'Saisissez une réponse courte dans le format demandé.',
      'Enter a short response in the requested format.',
    );
  if (stage === 'prefix') {
    const bounds = parsePrefix(raw);
    if (!bounds)
      return fail(
        'format',
        'Écrivez seulement les quantificateurs liés à leurs variables et domaines.',
        'Enter only the quantifiers with their bound variables and domains.',
      );
    if (
      bounds.length !== task.bounds.length ||
      bounds.some((b, i) => b.variable !== task.bounds[i]?.variable)
    )
      return fail(
        'quantifier-order',
        'Gardez toutes les variables dans leur ordre initial. La négation ne déplace pas les quantificateurs.',
        'Keep every variable in its original order. Negation does not move quantifiers.',
      );
    if (bounds.some((b, i) => b.domain !== task.bounds[i]?.domain))
      return fail(
        'domain',
        'Le domaine de chaque variable doit rester identique.',
        'The domain of each variable must remain unchanged.',
      );
    if (bounds.some((b, i) => b.q !== flipped(task.bounds[i]!.q)))
      return fail(
        'quantifier-swap',
        'Faites passer NON à travers chaque quantificateur, sans en oublier.',
        'Move NOT through every quantifier, without missing any.',
      );
    return ok;
  }
  if (stage === 'predicate') {
    const input = raw
      .replace(/not/gi, '¬')
      .replace(/and|&&/gi, '∧')
      .replace(/or|\|\|/gi, '∨')
      .replace(/=>/g, '⇒')
      .replace(/!/g, '¬')
      .replace(/\s/g, '');
    // Accept optional parentheses around the whole expression or each literal.
    const flat = input.replace(/^\(([^()]*)\)$/, '$1');
    const match = flat.match(
      /^(?:\((¬?[AB])\)|(¬?[AB]))([∧∨⇒])(?:\((¬?[AB])\)|(¬?[AB]))$/,
    );
    const first = match?.[1] ?? match?.[2];
    const second = match?.[4] ?? match?.[5];
    if (!first || !second || first.at(-1) === second.at(-1))
      return fail(
        'format',
        'Utilisez A et B une fois chacun, éventuellement précédés de ¬, avec un seul connecteur. Les autres formes ne sont pas évaluées ici.',
        'Use A and B once each, optionally preceded by ¬, with one connective. Other forms are not assessed here.',
      );
    const connector = task.connector === '⇒' ? '∧' : '∨';
    if (match?.[3] !== connector)
      return fail(
        'connective',
        'Reprenez la loi de négation du connecteur initial. Ne niez pas seulement un membre.',
        'Revisit the negation law for the original connective. Do not negate only one operand.',
      );
    const literals = [first, second];
    const expectedA = task.connector === '⇒' ? 'A' : '¬A';
    if (!literals.includes(expectedA) || !literals.includes('¬B'))
      return fail(
        'scope',
        'Vérifiez sur quels membres porte NON. Pour une implication, cherchez exactement son cas d’échec.',
        'Check which operands NOT applies to. For an implication, find its exact failure case.',
      );
    return ok;
  }
  if (stage === 'first-sign' || stage === 'second-sign') {
    const value = raw.trim().replace(/>=/g, '≥').replace(/<=/g, '≤');
    if (!['>', '<', '≥', '≤'].includes(value))
      return fail(
        'format',
        'Saisissez seulement un signe : <, >, ≤ ou ≥.',
        'Enter only one sign: <, >, ≤ or ≥.',
      );
    const i = stage === 'first-sign' ? 0 : 1;
    if (value !== signs(task)[i])
      return fail(
        'boundary',
        'Testez la valeur d’égalité. Si ce membre n’est pas nié, son signe doit rester inchangé.',
        'Test the equality boundary. If this operand is not negated, its sign must stay unchanged.',
      );
    return ok;
  }
  const value = raw.trim().replace(/−/g, '-').replace(',', '.');
  // Deliberately a bounded numeric witness format, not a general expression.
  if (!/^[+-]?\d{1,8}(?:\.\d{1,8})?$/.test(value))
    return fail(
      'format',
      'Saisissez un nombre décimal ou entier, sans expression.',
      'Enter an integer or decimal number, not an expression.',
    );
  const x = Number(value);
  if (!task.witness(x))
    return fail(
      'evidence',
      'Vérifiez le domaine puis toutes les conditions demandées. Pour un quantificateur universel, un seul cas ne suffit pas.',
      'Check the domain, then every required condition. For a universal quantifier, a single case is not enough.',
    );
  return ok;
}
