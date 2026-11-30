import { comparePolynomial } from './l39-polynomial.ts';

type Localized = { fr: string; en: string };
type Stage = {
  label: Localized;
  answer: string;
  hint: Localized;
  kind: 'polynomial' | 'domain' | 'expanded';
};
type Path = { label: Localized; stages: Stage[] };
type Challenge = {
  id: string;
  expression: string;
  paths: Path[];
  correction: Localized;
};

const copy = (fr: string, en: string): Localized => ({ fr, en });

function step(
  fr: string,
  en: string,
  answer: string,
  hintFr: string,
  hintEn: string,
  kind: Stage['kind'] = 'polynomial',
): Stage {
  return {
    label: copy(fr, en),
    answer,
    hint: copy(hintFr, hintEn),
    kind,
  };
}

const domain = (excluded: string) =>
  step(
    'Domaine : R ou x != valeur interdite',
    'Domain: R or x != excluded value',
    excluded,
    'Cherchez les zéros du dénominateur initial. Une simplification ne change pas le domaine.',
    'Find the zeros of the original denominator. Simplification does not change the domain.',
    'domain',
  );

const final = (answer: string, fr: string, en: string) =>
  step('Dérivée finale', 'Final derivative', answer, fr, en);

const productFinal = final(
  '6x^2+2x',
  'Additionnez les deux termes du produit, sans oublier un facteur non dérivé.',
  'Add the two product terms, retaining an undifferentiated factor in each.',
);

export const derivativeChallenges: Challenge[] = [
  {
    id: 'L39-DIAG-01',
    expression: '5x^4-3x+7',
    paths: [
      {
        label: copy('Somme et facteur constant', 'Sum and constant factor'),
        stages: [
          step(
            'Dérivée de x^4',
            'Derivative of x^4',
            '4x^3',
            'Multipliez par l’exposant puis diminuez-le de 1.',
            'Multiply by the exponent, then reduce it by 1.',
          ),
          step(
            'Dérivée de 5x^4',
            'Derivative of 5x^4',
            '20x^3',
            'Le facteur constant reste devant la dérivée.',
            'The constant factor stays in front of the derivative.',
          ),
          step(
            'Dérivée de -3x+7',
            'Derivative of -3x+7',
            '-3',
            'Une constante a une dérivée nulle ; la dérivée de x vaut 1.',
            'A constant has zero derivative; the derivative of x is 1.',
          ),
          final(
            '20x^3-3',
            'Additionnez les dérivées des termes.',
            'Add the derivatives of the terms.',
          ),
        ],
      },
    ],
    correction: copy(
      'Sur R : 5·4x^3−3·1+0 = 20x^3−3.',
      'On R: 5·4x^3−3·1+0 = 20x^3−3.',
    ),
  },
  {
    id: 'L39-DIAG-02',
    expression: 'x^2(2x+1)',
    paths: [
      {
        label: copy('Règle du produit', 'Product rule'),
        stages: [
          step(
            'Dérivée du premier facteur x^2',
            'Derivative of the first factor x^2',
            '2x',
            'Appliquez la règle de puissance.',
            'Apply the power rule.',
          ),
          step(
            'Dérivée du second facteur 2x+1',
            'Derivative of the second factor 2x+1',
            '2',
            'Le terme constant disparaît.',
            'The constant term disappears.',
          ),
          productFinal,
        ],
      },
      {
        label: copy('Développer puis dériver', 'Expand then differentiate'),
        stages: [
          step(
            'Forme polynomiale développée de la fonction',
            'Expanded polynomial form of the function',
            '2x^3+x^2',
            'Distribuez le facteur x^2 à chacun des termes.',
            'Distribute the factor x^2 to each term.',
            'expanded',
          ),
          final(
            '6x^2+2x',
            'Dérivez chaque terme de la somme.',
            'Differentiate each term of the sum.',
          ),
        ],
      },
    ],
    correction: copy(
      'Sur R : 2x(2x+1)+2x^2 = 6x^2+2x.',
      'On R: 2x(2x+1)+2x^2 = 6x^2+2x.',
    ),
  },
  {
    id: 'L39-DIAG-03',
    expression: '(2x+3)/(x-1)',
    paths: [
      {
        label: copy('Règle du quotient', 'Quotient rule'),
        stages: [
          domain('1'),
          step(
            'Dérivée du numérateur',
            'Derivative of the numerator',
            '2',
            'Dérivez le haut terme par terme.',
            'Differentiate the top term by term.',
          ),
          step(
            'Dérivée du dénominateur',
            'Derivative of the denominator',
            '1',
            'Dérivez le bas terme par terme.',
            'Differentiate the bottom term by term.',
          ),
          step(
            'Numérateur de la dérivée',
            'Numerator of the derivative',
            '-5',
            'Vérifiez l’ordre de la soustraction : dérivée du haut fois le bas, moins le haut fois la dérivée du bas.',
            'Check subtraction order: derivative of top times bottom minus top times derivative of bottom.',
          ),
          step(
            'Dénominateur de la dérivée',
            'Denominator of the derivative',
            '(x-1)^2',
            'Le dénominateur initial doit être mis au carré.',
            'The original denominator must be squared.',
          ),
        ],
      },
    ],
    correction: copy(
      'f′(x) = −5/(x−1)^2, x ≠ 1. Le numérateur est 2(x−1)−(2x+3).',
      'f′(x) = −5/(x−1)^2, x ≠ 1. The numerator is 2(x−1)−(2x+3).',
    ),
  },
  {
    id: 'L39-DIAG-04',
    expression: '(2x-3)^3',
    paths: [
      {
        label: copy('Règle de la chaîne', 'Chain rule'),
        stages: [
          step(
            'Dérivée de la fonction intérieure 2x−3',
            'Derivative of the inner function 2x−3',
            '2',
            'Dérivez la fonction intérieure comme une fonction affine.',
            'Differentiate the inner function as an affine function.',
          ),
          step(
            'Dérivée extérieure évaluée en 2x−3 (sans facteur intérieur)',
            'Outer derivative evaluated at 2x−3 (without inner factor)',
            '3(2x-3)^2',
            'Réduisez l’exposant de 1 en gardant toute l’expression intérieure.',
            'Reduce the exponent by 1 while retaining the whole inner expression.',
          ),
          final(
            '6(2x-3)^2',
            'Multipliez la dérivée extérieure par la dérivée intérieure.',
            'Multiply the outer derivative by the inner derivative.',
          ),
        ],
      },
      {
        label: copy('Développer puis dériver', 'Expand then differentiate'),
        stages: [
          step(
            'Forme polynomiale développée de la fonction',
            'Expanded polynomial form of the function',
            '8x^3-36x^2+54x-27',
            'Développez le cube, en conservant tous les termes.',
            'Expand the cube, keeping every term.',
            'expanded',
          ),
          final(
            '24x^2-72x+54',
            'Dérivez chaque terme de la somme.',
            'Differentiate each term of the sum.',
          ),
        ],
      },
    ],
    correction: copy(
      'Sur R : 3(2x−3)^2·2 = 24x^2−72x+54.',
      'On R: 3(2x−3)^2·2 = 24x^2−72x+54.',
    ),
  },
  {
    id: 'L39-DIAG-05',
    expression: '(x^2-9)/(x-3)',
    paths: [
      {
        label: copy('Simplifier puis dériver', 'Simplify then differentiate'),
        stages: [
          domain('3'),
          step(
            'Expression simplifiée sur le domaine initial',
            'Simplified expression on the original domain',
            'x+3',
            'Factorisez la différence de deux carrés avant de simplifier.',
            'Factor the difference of two squares before simplifying.',
          ),
          final(
            '1',
            'Dérivez la fonction simplifiée sans rétablir l’entrée interdite.',
            'Differentiate the simplified function without restoring the excluded input.',
          ),
          domain('3'),
        ],
      },
    ],
    correction: copy(
      'f(x)=x+3 et f′(x)=1 seulement pour x ≠ 3.',
      'f(x)=x+3 and f′(x)=1 only for x ≠ 3.',
    ),
  },
];

export function checkDerivativeStage(
  challenge: number,
  path: number,
  position: number,
  raw: string,
): 'correct' | 'different' | 'format' {
  const stage = derivativeChallenges[challenge]?.paths[path]?.stages[position];
  if (!stage || typeof raw !== 'string' || raw.length > 100) return 'format';
  if (stage.kind !== 'domain') {
    if (stage.kind === 'expanded' && /[()]/.test(raw)) return 'different';
    return comparePolynomial(raw, stage.answer);
  }
  const domain = raw.replace(/\s/g, '').replace(/−/g, '-');
  if (domain === 'R' || domain === 'ℝ') return 'different';
  const match = /^x(?:!=|≠)(-?\d{1,6})$/.exec(domain);
  if (!match) return 'format';
  return BigInt(match[1]!) === BigInt(stage.answer)
    ? 'correct'
    : 'different';
}
