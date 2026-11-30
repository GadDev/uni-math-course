import { useEffect, useId, useRef, useState } from 'react';
import type { Locale } from '../lib/i18n';
import {
  checkEquationStep,
  checkSolutionSet,
  equationChallenges,
} from '../lib/l24-equation-diagnostic';
import '../styles/equation-diagnostic.css';

export default function EquationDiagnostic({ locale }: { locale: Locale }) {
  const fr = locale === 'fr';
  const t = (a: string, b: string) => (fr ? a : b);
  const id = useId();
  const field = useRef<HTMLInputElement>(null);
  const [ready, setReady] = useState(false);
  const [index, setIndex] = useState(0);
  const [steps, setSteps] = useState<string[]>([]);
  const [answer, setAnswer] = useState('');
  const [message, setMessage] = useState('');
  const [invalid, setInvalid] = useState(false);
  const [finished, setFinished] = useState(false);
  const [setAnswerKind, setSetAnswerKind] = useState<'all' | 'none' | ''>('');
  const [complete, setComplete] = useState(false);
  const [assisted, setAssisted] = useState(false);
  const [hint, setHint] = useState(false);
  useEffect(() => setReady(true), []);

  const original = equationChallenges[index]!.original;
  const current = steps.at(-1) ?? original;
  const constantCase = index >= 2;

  function reset(next: number) {
    setIndex(next);
    setSteps([]);
    setAnswer('');
    setMessage('');
    setInvalid(false);
    setFinished(false);
    setSetAnswerKind('');
    setComplete(false);
    setAssisted(false);
    setHint(false);
  }

  function check() {
    const verdict = checkEquationStep(current, answer);
    if (!verdict.correct) {
      const feedback = {
        format: t(
          'Format non évalué. Utilisez des sommes de termes en x et de nombres, sans parenthèses ni division par x.',
          'Unsupported format. Use sums of x terms and numbers, without brackets or division by x.',
        ),
        boundary: t(
          'La borne est correcte, mais testez si elle doit être incluse.',
          'The boundary is correct, but check whether it is included.',
        ),
        direction: t(
          'Vérifiez le sens de l’inégalité, notamment après une division par un nombre négatif.',
          'Check the inequality direction, especially after division by a negative number.',
        ),
        'non-equivalent': t(
          'Cette ligne change l’ensemble des solutions. Vérifiez les deux membres et les opérations réversibles.',
          'This line changes the solution set. Check both sides and reversible operations.',
        ),
      };
      setMessage(feedback[verdict.reason]);
      setInvalid(true);
      setAssisted(true);
      field.current?.focus();
      return;
    }
    setSteps((previous) => [...previous, answer.trim()]);
    setAnswer('');
    setInvalid(false);
    setHint(false);
    setFinished(verdict.finished);
    setComplete(verdict.finished && !constantCase);
    setMessage(t('Ligne équivalente.', 'Equivalent line.'));
    if (!verdict.finished) field.current?.focus();
  }

  function finishSet() {
    if (!setAnswerKind) return;
    const correct = checkSolutionSet(original, setAnswerKind);
    setComplete(correct);
    setMessage(
      correct
        ? t('Ensemble de solutions correct.', 'Correct solution set.')
        : t(
            'Vérifiez si la condition constante est vraie ou fausse.',
            'Check whether the constant condition is true or false.',
          ),
    );
    if (!correct) setAssisted(true);
  }

  return (
    <section
      className="equation-diagnostic"
      data-equation-diagnostic
      aria-labelledby={id}
    >
      <h3 id={id}>
        {t(
          'Atelier : transformer sans perdre de solutions',
          'Workshop: transform without losing solutions',
        )}
      </h3>
      <p>
        {t(
          'Écrivez chaque nouvelle ligne sur ℝ. Plusieurs chemins sont possibles. La vérification compare les ensembles de solutions, pas votre opération mentale.',
          'Enter each new line over ℝ. Several paths are possible. Checking compares solution sets, not your mental operation.',
        )}
      </p>
      <div hidden={!ready}>
        <label htmlFor={id + '-challenge'}>
          {t('Défi de transformation', 'Transformation challenge')}
        </label>
        <select
          id={id + '-challenge'}
          value={index}
          onChange={(event) => reset(Number(event.currentTarget.value))}
        >
          {equationChallenges.map((item, i) => (
            <option key={item.id} value={i}>
              {item.original}
            </option>
          ))}
        </select>
        <p data-equation-current>
          <strong>{current}</strong>
        </p>
        {steps.length > 0 && (
          <ol data-equation-trace>
            {steps.map((step, i) => (
              <li key={i}>{step}</li>
            ))}
          </ol>
        )}
        {!finished && (
          <form
            onSubmit={(event) => {
              event.preventDefault();
              check();
            }}
          >
            <label htmlFor={id + '-answer'}>
              {t('Nouvelle ligne', 'New line')}
            </label>
            <p id={id + '-format'}>
              {t(
                'Saisissez une équation ou inéquation affine. Exemples de syntaxe : 2x, -x, 1/2x, 0,5, <=. Pas de parenthèses.',
                'Enter an affine equation or inequality. Syntax examples: 2x, -x, 1/2x, 0.5, <=. No brackets.',
              )}
            </p>
            <input
              id={id + '-answer'}
              ref={field}
              value={answer}
              maxLength={100}
              aria-invalid={invalid}
              aria-describedby={id + '-format ' + id + '-feedback'}
              onChange={(event) => {
                setAnswer(event.currentTarget.value);
                setInvalid(false);
                setMessage('');
              }}
            />
            <div className="method-actions">
              <button
                type="submit"
                disabled={!answer.trim() || steps.length >= 20}
              >
                {t('Vérifier cette ligne', 'Check this line')}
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
                {t('Indice de transformation', 'Transformation hint')}
              </button>
            </div>
            <p id={id + '-hint'} hidden={!hint}>
              {t(
                'Ajoutez ou soustrayez la même expression des deux côtés. Divisez seulement par une constante non nulle ; si elle est négative, inversez l’ordre.',
                'Add or subtract the same expression on both sides. Divide only by a nonzero constant; reverse the order when it is negative.',
              )}
            </p>
            {steps.length >= 20 && (
              <p>
                {t(
                  'Limite de 20 lignes : recommencez.',
                  '20-line limit: restart.',
                )}
              </p>
            )}
          </form>
        )}
        {finished && constantCase && !complete && (
          <form
            onSubmit={(event) => {
              event.preventDefault();
              finishSet();
            }}
          >
            <label htmlFor={id + '-set'}>
              {t('Ensemble de solutions', 'Solution set')}
            </label>
            <select
              id={id + '-set'}
              value={setAnswerKind}
              onChange={(event) => {
                const value = event.currentTarget.value;
                setSetAnswerKind(
                  value === 'all' || value === 'none' ? value : '',
                );
              }}
            >
              <option value="">{t('Choisir…', 'Choose…')}</option>
              <option value="all">ℝ</option>
              <option value="none">∅</option>
            </select>
            <button type="submit" disabled={!setAnswerKind}>
              {t('Vérifier S', 'Check S')}
            </button>
          </form>
        )}
        <p id={id + '-feedback'} role="status" aria-atomic="true">
          {message}
        </p>
        {complete && (
          <div data-equation-complete>
            <p>
              {t(
                'Résolution validée. Justifiez sur papier chaque transformation et vérifiez dans la condition de départ.',
                'Solution validated. Justify each transformation on paper and verify it against the original condition.',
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
          {t('Recommencer les transformations', 'Restart transformations')}
        </button>
      </div>
      <p hidden={ready}>
        {t(
          'Activez JavaScript pour l’atelier ; les exemples et corrections sur papier restent disponibles.',
          'Enable JavaScript for the workshop; paper examples and solutions remain available.',
        )}
      </p>
      <p>
        {t(
          'Entraînement public non noté, non enregistré. Les expressions non affines et les domaines avec valeurs interdites sont à traiter sur papier.',
          'Public ungraded, unsaved practice. Use the paper exercises for non-affine expressions and domains with excluded values.',
        )}
      </p>
    </section>
  );
}
