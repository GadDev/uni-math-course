import type { LzwStep } from './lzw.ts';

type Field = 'output' | 'entry';
type Reason = 'malformed' | 'output' | 'dictionary-transition';
type Diagnostic =
  | { correct: true }
  | {
      correct: false;
      field: Field;
      reason: Reason;
      feedback: { fr: string; en: string };
    };

const none = '—';
const normalise = (value: string) =>
  value.trim() === '-' ? none : value.trim();

function retry(
  field: Field,
  reason: Reason,
  fr: string,
  en: string,
): Diagnostic {
  return {
    correct: false,
    field,
    reason,
    feedback: { fr: 'À revoir. ' + fr, en: 'Try again. ' + en },
  };
}

/**
 * Public workshop only. Check the visible transition in dependency order:
 * output first, completed dictionary addition second. Never include the
 * expected output, expected word or worked trace in a failed verdict.
 * This is not a diagnosis of the learner's unobserved reasoning.
 */
export function checkGuidedLzwStep(
  step: LzwStep,
  direction: 'encode' | 'decode',
  rawOutput: string,
  rawEntry: string,
): Diagnostic {
  const output = normalise(rawOutput);
  const entry = normalise(rawEntry);
  const word = /^[A-Z]{1,96}$/;
  const code = /^[1-9]\d{0,15}$/;
  const validOutput =
    direction === 'encode'
      ? output === none ||
        (code.test(output) && Number.isSafeInteger(Number(output)))
      : word.test(output);
  if (!validOutput)
    return retry(
      'output',
      'malformed',
      direction === 'encode'
        ? 'Saisissez un entier positif sans zéro initial, ou un tiret.'
        : 'Saisissez le morceau décodé en lettres A–Z.',
      direction === 'encode'
        ? 'Enter a positive integer without a leading zero, or a dash.'
        : 'Enter the decoded chunk using A–Z letters.',
    );

  const expected =
    direction === 'encode' ? String(step.emitted ?? none) : step.phrase;
  if (output !== expected) {
    if (direction === 'encode')
      return retry(
        'output',
        'output',
        'Vérifiez la présence de wc dans le dictionnaire avant cette étape, ou la règle de fin du message. Le code à émettre est celui de w, pas de wc.',
        'Check whether wc is in the dictionary before this step, or apply the end-of-message rule. The emitted code is for w, not wc.',
      );
    return retry(
      'output',
      'output',
      'Recherchez le code reçu dans le dictionnaire précédent. Si c’est le prochain numéro libre, utilisez la règle du cas particulier.',
      'Look up the received code in the previous dictionary. If it is the next free number, apply the special-case rule.',
    );
  }
  if (entry !== none && !word.test(entry))
    return retry(
      'entry',
      'malformed',
      'La sortie est correcte. Saisissez seulement la chaîne en lettres A–Z, ou un tiret, sans numéro.',
      'The output is correct. Enter only the A–Z string, or a dash, without a number.',
    );
  if (entry !== (step.added?.word ?? none))
    return direction === 'encode'
      ? retry(
          'entry',
          'dictionary-transition',
          'La sortie est correcte. Vérifiez quand wc est ajouté et ce qui se passe à la fin du message.',
          'The output is correct. Check when wc is added and what happens at the end of the message.',
        )
      : retry(
          'entry',
          'dictionary-transition',
          'Le morceau est correct. Vérifiez s’il existe une entrée précédente à compléter, et quelle lettre du nouveau morceau utiliser.',
          'The chunk is correct. Check whether a previous entry needs completing and which letter of the new chunk to use.',
        );
  return { correct: true };
}
