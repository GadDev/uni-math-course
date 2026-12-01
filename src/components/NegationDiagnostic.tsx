import { useEffect, useId, useRef, useState } from 'react';
import type { Locale } from '../lib/i18n';
import {
  atomText,
  checkNegationStep,
  negationCases,
  negationStages,
  predicateText,
  prefixText,
} from '../lib/l12-negation-diagnostic';
import '../styles/l12-negation-diagnostic.css';

export default function NegationDiagnostic({ locale }: { locale: Locale }) {
  const fr = locale === 'fr';
  const t = (a: string, b: string) => (fr ? a : b);
  const id = useId();
  const inputRef = useRef<HTMLInputElement>(null);
  const [ready, setReady] = useState(false);
  const [index, setIndex] = useState(0);
  const [accepted, setAccepted] = useState<string[]>([]);
  const [answer, setAnswer] = useState('');
  const [error, setError] = useState('');
  const [hint, setHint] = useState(false);
  const [assisted, setAssisted] = useState(false);
  useEffect(() => setReady(true), []);

  const task = negationCases[index]!;
  const stage = negationStages[accepted.length];
  const done = stage === undefined;
  const labels = [
    t('Quantificateurs et domaines', 'Quantifiers and domains'),
    t('Connecteur et portée de NON', 'Connective and scope of NOT'),
    t('Signe de A', 'Sign of A'),
    t('Signe de B', 'Sign of B'),
    t('Témoin ou contre-exemple', 'Witness or counterexample'),
  ];
  const instructions = [
    t(
      'Écrivez le nouveau préfixe avec ses variables et domaines. Vous pouvez écrire forall, exists, in, R ou Z.',
      'Write the new prefix with its variables and domains. You may type forall, exists, in, R or Z.',
    ),
    t(
      'Exprimez le prédicat nié avec A, B, ¬, ∧ ou ∨. Vous pouvez écrire not, and, or. L’ordre des deux membres est libre.',
      'Express the negated predicate using A, B, ¬, ∧ or ∨. You may type not, and, or. Either operand order is accepted.',
    ),
    t(
      'Écrivez le signe de comparaison de A dans le nouveau prédicat. Si A reste positif, gardez son signe.',
      'Enter the comparison sign of A in the new predicate. If A remains positive, retain its sign.',
    ),
    t(
      'Écrivez le signe de comparaison de B dans le nouveau prédicat.',
      'Enter the comparison sign of B in the new predicate.',
    ),
    task.evidence[locale],
  ];
  const hints = [
    t(
      'NON traverse un quantificateur à la fois. Ne changez ni la variable ni son domaine.',
      'NOT crosses one quantifier at a time. Do not change the variable or its domain.',
    ),
    t(
      'Une implication échoue dans un seul cas. Pour ET, demandez-vous si les deux membres doivent échouer ou si un seul suffit.',
      'An implication fails in just one case. For AND, ask whether both operands must fail or one failure suffices.',
    ),
    t(
      'Remplacez les deux expressions par des valeurs égales. La négation doit inverser la vérité ; un membre non nié garde sa vérité.',
      'Let the two expressions be equal. Negation must reverse truth; an unnegated operand keeps its truth.',
    ),
    t(
      'Vérifiez l’égalité et un cas de chaque côté de la frontière.',
      'Check equality and one case on each side of the boundary.',
    ),
    t(
      'Un témoin doit appartenir à son domaine. Pour le défi imbriqué, testez chaque y du domaine Y.',
      'A witness must belong to its domain. For the nested challenge, test every y in Y.',
    ),
  ];

  function reset(next: number) {
    setIndex(next);
    setAccepted([]);
    setAnswer('');
    setError('');
    setHint(false);
    setAssisted(false);
  }

  function check() {
    if (!stage) return;
    const verdict = checkNegationStep(task, stage, answer);
    if (!verdict.correct) {
      setError(verdict.feedback[locale]);
      setAssisted(true);
      inputRef.current?.focus();
      return;
    }
    setAccepted((previous) => [...previous, answer.trim()]);
    setAnswer('');
    setError('');
    setHint(false);
    inputRef.current?.focus();
  }

  return (
    <section
      className="negation-diagnostic"
      data-negation-diagnostic
      aria-labelledby={id}
    >
      <h3 id={id}>
        {t(
          'Atelier : nier une assertion pas à pas',
          'Workshop: negate a statement step by step',
        )}
      </h3>
      <p>
        {t(
          'Construisez la négation, sans choisir parmi des réponses. Chaque étape doit être correcte avant de continuer.',
          'Construct the negation rather than selecting an answer. Each step must be correct before moving on.',
        )}
      </p>
      <p>
        {t(
          'Atelier public non noté : aucune tentative ni preuve de maîtrise n’est enregistrée.',
          'Public ungraded workshop: no attempt or mastery evidence is saved.',
        )}
      </p>
      <div hidden={!ready}>
        <label htmlFor={id + '-case'}>
          {t('Défi de négation', 'Negation challenge')}
        </label>
        <select
          id={id + '-case'}
          value={index}
          onChange={(event) => reset(Number(event.currentTarget.value))}
        >
          {negationCases.map((item, i) => (
            <option key={item.id} value={i}>
              {i + 1} · {['∀ / ⇒', '∃ / ∧', '∀∃ / ∧'][i]}
            </option>
          ))}
        </select>
        <p>{task.domainNote}</p>
        <p data-negation-original>
          <strong>
            {prefixText(task)} [{predicateText(task)}]
          </strong>
        </p>
        <p>
          A : {atomText(task.atoms[0])} · B : {atomText(task.atoms[1])}
        </p>
        <p>
          {t('Étapes validées', 'Validated steps')} : {accepted.length} /{' '}
          {negationStages.length}
        </p>
        {accepted.length > 0 && (
          <ol data-negation-accepted>
            {accepted.map((value, i) => (
              <li key={negationStages[i]}>
                {labels[i]} : {value}
              </li>
            ))}
          </ol>
        )}
        {stage && (
          <form
            onSubmit={(event) => {
              event.preventDefault();
              check();
            }}
          >
            <label htmlFor={id + '-answer'}>
              {accepted.length + 1}. {labels[accepted.length]}
            </label>
            <p id={id + '-instruction'}>{instructions[accepted.length]}</p>
            <input
              id={id + '-answer'}
              ref={inputRef}
              value={answer}
              maxLength={120}
              autoComplete="off"
              aria-invalid={Boolean(error)}
              aria-describedby={id + '-instruction ' + id + '-feedback'}
              onChange={(event) => {
                setAnswer(event.currentTarget.value);
                setError('');
              }}
            />
            <div
              className="negation-symbols"
              aria-label={t('Symboles à insérer', 'Insert symbols')}
            >
              {['∀', '∃', '∈', 'ℝ', 'ℤ', '¬', '∧', '∨', '≤', '≥'].map(
                (symbol) => (
                  <button
                    key={symbol}
                    type="button"
                    onClick={() => {
                      const start =
                        inputRef.current?.selectionStart ?? answer.length;
                      const end = inputRef.current?.selectionEnd ?? start;
                      setAnswer(
                        answer.slice(0, start) + symbol + answer.slice(end),
                      );
                      setError('');
                      inputRef.current?.focus();
                    }}
                  >
                    {symbol}
                  </button>
                ),
              )}
            </div>
            <div className="finite-actions">
              <button type="submit" disabled={!answer.trim()}>
                {t('Vérifier cette étape', 'Check this step')}
              </button>
              <button
                type="button"
                aria-expanded={hint}
                aria-controls={id + '-hint'}
                onClick={() => {
                  setHint(!hint);
                  setAssisted(true);
                }}
              >
                {t('Indice', 'Hint')}
              </button>
            </div>
            <p id={id + '-hint'} hidden={!hint}>
              {hints[accepted.length]}
            </p>
          </form>
        )}
        <p id={id + '-feedback'} role="status" aria-atomic="true">
          {error
            ? t('À revoir : ', 'Try again: ') + error
            : done
              ? t('Toutes les étapes sont validées.', 'All steps validated.')
              : accepted.length > 0
                ? t('Étape correcte. Continuez.', 'Step correct. Continue.')
                : ''}
        </p>
        {done && (
          <div data-negation-solution>
            <p>
              <strong>
                {prefixText(task, true)} [{predicateText(task, true)}]
              </strong>
            </p>
            <p>{task.proof[locale]}</p>
            <p>
              {t(
                'Sur papier, justifiez chaque transformation et comparez-la à votre construction. Le témoin est vérifié, pas votre preuve rédigée.',
                'On paper, justify every transformation and compare it with your construction. The witness is checked, not your written proof.',
              )}
            </p>
            <p>
              {assisted
                ? t(
                    'Parcours avec aide ou nouvelle tentative.',
                    'Path with help or a retry.',
                  )
                : t(
                    'Parcours sans indice ni erreur soumise.',
                    'Path without hints or submitted errors.',
                  )}
            </p>
          </div>
        )}
        <button type="button" onClick={() => reset(index)}>
          {t('Recommencer ce défi', 'Restart this challenge')}
        </button>
      </div>
      <p hidden={ready}>
        {t(
          'Activez JavaScript pour la vérification pas à pas. Les exercices sur papier et leurs corrections restent disponibles ci-dessous.',
          'Enable JavaScript for step-by-step checking. The paper exercises and their solutions remain available below.',
        )}
      </p>
    </section>
  );
}
