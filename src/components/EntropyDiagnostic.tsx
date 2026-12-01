import { useId, useRef, useState } from 'react';
import {
  checkEntropyStep,
  entropyChallenges,
  entropySteps,
  showEntropyStep,
  symbols,
} from '../lib/l48-entropy-diagnostic';
import '../styles/entropy-diagnostic.css';

type Locale = 'fr' | 'en';

export default function EntropyDiagnostic({ locale }: { locale: Locale }) {
  const t = (fr: string, en: string) => (locale === 'fr' ? fr : en);
  const id = useId();
  const field = useRef<HTMLInputElement>(null);
  const select = useRef<HTMLSelectElement>(null);
  const [index, setIndex] = useState(0);
  const [position, setPosition] = useState(0);
  const [answer, setAnswer] = useState('');
  const [feedback, setFeedback] = useState('');
  const [invalid, setInvalid] = useState(false);
  const [assisted, setAssisted] = useState(false);
  const [hint, setHint] = useState(false);
  const challenge = entropyChallenges[index]!;
  const steps = entropySteps(challenge);
  const stage = steps[position];

  function reset(next: number) {
    setIndex(next);
    setPosition(0);
    setAnswer('');
    setFeedback('');
    setInvalid(false);
    setAssisted(false);
    setHint(false);
  }

  function change(value: string) {
    setAnswer(value);
    setInvalid(false);
    setFeedback('');
  }

  function check() {
    if (!stage) return;
    const result = checkEntropyStep(stage, answer);
    if (result !== 'correct') {
      setInvalid(true);
      setAssisted(true);
      setFeedback(
        result === 'format'
          ? t(
              'Format non reconnu. Respectez le format demandé.',
              'Unsupported format. Use the requested format.',
            )
          : stage.hint[locale],
      );
      (field.current ?? select.current)?.focus();
      return;
    }
    setPosition((previous) => previous + 1);
    change('');
    setHint(false);
    setFeedback(t('Étape correcte.', 'Correct step.'));
  }

  function cell(key: string) {
    const at = steps.findIndex((s) => s.id === key);
    return at >= 0 && at < position ? showEntropyStep(steps[at]!, locale) : '—';
  }

  return (
    <section
      className="info-lab entropy-diagnostic"
      data-entropy-diagnostic
      aria-labelledby={id}
    >
      <p id={id}>
        <strong>
          {t(
            'Atelier : calculer l’entropie pas à pas',
            'Workshop: calculate entropy step by step',
          )}
        </strong>
      </p>
      <p>
        {t(
          'Vérifiez la distribution avant tout logarithme. Une erreur bloque l’étape actuelle.',
          'Check the distribution before any logarithm. An error blocks the current step.',
        )}
      </p>
      <div className="info-controls">
        <label htmlFor={id + '-challenge'}>{t('Défi', 'Challenge')}</label>
        <select
          id={id + '-challenge'}
          value={index}
          onChange={(e) => reset(Number(e.currentTarget.value))}
        >
          {entropyChallenges.map((item, i) => (
            <option key={item.id} value={i}>
              {t('Défi', 'Challenge')} {i + 1}
            </option>
          ))}
        </select>
        <p>
          {challenge.allowZero
            ? t(
                'Extension : les probabilités nulles sont autorisées.',
                'Extension: zero probabilities are allowed.',
              )
            : t(
                'Convention du cours : chaque probabilité doit être strictement positive.',
                'Course convention: every probability must be strictly positive.',
              )}
        </p>
        <div
          className="entropy-table"
          role="region"
          aria-label={t('Calculs validés', 'Validated calculations')}
          tabIndex={0}
        >
          <table>
            <caption>
              {t('Probabilités et calculs', 'Probabilities and calculations')}
            </caption>
            <thead>
              <tr>
                <th scope="col">s</th>
                <th scope="col">p</th>
                <th scope="col">log₂(p)</th>
                <th scope="col">I(s)</th>
                <th scope="col">pI(s)</th>
              </tr>
            </thead>
            <tbody>
              {challenge.numerators.map((n, i) => {
                const s = symbols[i]!;
                return (
                  <tr key={s}>
                    <th scope="row">{s}</th>
                    <td>
                      {n}/{challenge.denominator}
                    </td>
                    <td>{cell('log-' + s)}</td>
                    <td>{cell('info-' + s)}</td>
                    <td>{cell('weighted-' + s)}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        {challenge.code && (
          <>
            <p>{t('Table de codage', 'Code table')}</p>
            <div className="info-words">
              {Object.entries(challenge.code).map(([s, w]) => (
                <code key={s}>
                  {s} → {w}
                </code>
              ))}
            </div>
            <p>
              {t('Message', 'Message')} : <code>{challenge.message}</code>
            </p>
          </>
        )}
        <p>
          {t('Étapes validées', 'Validated steps')} : {position}/{steps.length}
        </p>
        <dl data-entropy-validated>
          {steps
            .slice(0, position)
            .filter((s) => !/^(log|info|weighted)-/.test(s.id))
            .map((s) => (
              <div key={s.id}>
                <dt>{s.label[locale]}</dt>
                <dd>{showEntropyStep(s, locale)}</dd>
              </div>
            ))}
        </dl>
        {stage && (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              check();
            }}
          >
            <label htmlFor={id + '-answer'}>{stage.label[locale]}</label>
            {stage.options ? (
              <select
                id={id + '-answer'}
                ref={select}
                value={answer}
                aria-invalid={invalid}
                aria-describedby={id + '-feedback'}
                onChange={(e) => change(e.currentTarget.value)}
              >
                <option value="">{t('Choisir…', 'Choose…')}</option>
                {stage.options.map((o) => (
                  <option key={o.value} value={o.value}>
                    {o.label[locale]}
                  </option>
                ))}
              </select>
            ) : (
              <>
                <p id={id + '-format'}>
                  {stage.expected &&
                  typeof stage.expected !== 'string' &&
                  stage.expected.approximate
                    ? t(
                        'Décimal à quatre décimales au moins, ou valeur exacte si possible. Gardez les chiffres non arrondis pour le calcul suivant.',
                        'Decimal to at least four places, or exact value if possible. Keep unrounded digits for the next calculation.',
                      )
                    : t(
                        'Entier, fraction ou décimal exact.',
                        'Integer, fraction or exact decimal.',
                      )}
                </p>
                <input
                  id={id + '-answer'}
                  ref={field}
                  value={answer}
                  maxLength={40}
                  autoComplete="off"
                  aria-invalid={invalid}
                  aria-describedby={id + '-format ' + id + '-feedback'}
                  onChange={(e) => change(e.currentTarget.value)}
                />
              </>
            )}
            <div className="info-actions">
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
              {stage.hint[locale]}
            </p>
          </form>
        )}
        <p id={id + '-feedback'} role="status" aria-atomic="true">
          {invalid ? t('À revoir : ', 'Try again: ') : ''}
          {feedback}
        </p>
        {!stage && (
          <div data-entropy-complete>
            <p>
              {steps.length === 2
                ? t(
                    'Distribution invalide : on ne calcule pas H.',
                    'Invalid distribution: do not calculate H.',
                  )
                : t(
                    'H dépend des probabilités, L dépend aussi du code, et la longueur totale dépend du message.',
                    'H depends on probabilities, L also depends on the code, and total length depends on the message.',
                  )}
            </p>
            {index === 5 && (
              <p>
                {t(
                  'Trois contributions affichées à 0,5283 donnent 1,5849 ; la somme non arrondie vaut environ 1,5850.',
                  'Three contributions displayed as 0.5283 sum to 1.5849; the unrounded sum is approximately 1.5850.',
                )}
              </p>
            )}
            <p>
              {t(
                'Justifiez chaque calcul sur papier. Les réponses seules ne prouvent pas la méthode.',
                'Justify each calculation on paper. Answers alone do not prove the method.',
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
        <div className="info-actions">
          <button type="button" onClick={() => reset(index)}>
            {t('Recommencer ce défi', 'Restart this challenge')}
          </button>
        </div>
      </div>
      <p>
        {t(
          'Atelier public non noté, sans enregistrement de progression.',
          'Public ungraded workshop without saved progress.',
        )}
      </p>
    </section>
  );
}
