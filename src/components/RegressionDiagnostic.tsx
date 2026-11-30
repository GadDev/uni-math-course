import { useEffect, useId, useRef, useState } from 'react';
import type { Locale } from '../lib/i18n';
import {
  checkRegressionStep,
  displayRational,
  regressionChallenges,
  regressionSteps,
} from '../lib/l35-regression-diagnostic';
import '../styles/l35-diagnostic.css';

export default function RegressionDiagnostic({ locale }: { locale: Locale }) {
  const t = (fr: string, en: string) => (locale === 'fr' ? fr : en);
  const id = useId();
  const field = useRef<HTMLInputElement>(null);
  const [ready, setReady] = useState(false);
  const [index, setIndex] = useState(0);
  const [position, setPosition] = useState(0);
  const [answer, setAnswer] = useState('');
  const [feedback, setFeedback] = useState('');
  const [invalid, setInvalid] = useState(false);
  const [hint, setHint] = useState(false);
  const [assisted, setAssisted] = useState(false);
  useEffect(() => setReady(true), []);

  const challenge = regressionChallenges[index]!;
  const steps = regressionSteps(challenge.points, challenge.predictAt);
  const stage = steps[position];

  function reset(next: number) {
    setIndex(next);
    setPosition(0);
    setAnswer('');
    setFeedback('');
    setInvalid(false);
    setHint(false);
    setAssisted(false);
  }

  function check() {
    if (!stage) return;
    const result = checkRegressionStep(stage, answer);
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
      field.current?.focus();
      return;
    }
    setPosition((previous) => previous + 1);
    setAnswer('');
    setInvalid(false);
    setHint(false);
    setFeedback(t('Étape correcte.', 'Correct step.'));
    field.current?.focus();
  }

  return (
    <section
      className="geo-lab regression-diagnostic"
      data-regression-diagnostic
      aria-labelledby={id}
    >
      <p className="geo-title" id={id}>
        {t(
          'Atelier : calculer la régression pas à pas',
          'Workshop: calculate regression step by step',
        )}
      </p>
      <p>
        {t(
          'Remplissez les calculs dans l’ordre. Une erreur bloque l’étape actuelle, sans révéler les réponses suivantes.',
          'Complete the calculations in order. An error blocks the current step without revealing subsequent answers.',
        )}
      </p>
      <div hidden={!ready}>
        <label htmlFor={id + '-challenge'}>
          {t('Jeu de données', 'Dataset')}
        </label>
        <select
          id={id + '-challenge'}
          value={index}
          onChange={(event) => reset(Number(event.currentTarget.value))}
        >
          {regressionChallenges.map((item, i) => (
            <option key={item.id} value={i}>
              {t('Défi', 'Challenge')} {i + 1}
            </option>
          ))}
        </select>
        <div
          className="geo-table"
          role="region"
          aria-label={t('Observations', 'Observations')}
          tabIndex={0}
        >
          <table>
            <caption>
              {t(
                'Données et calculs validés',
                'Data and validated calculations',
              )}
            </caption>
            <thead>
              <tr>
                <th scope="col">i</th>
                <th scope="col">xᵢ</th>
                <th scope="col">yᵢ</th>
                <th scope="col">xᵢ − x̄</th>
                <th scope="col">yᵢ − ȳ</th>
                <th scope="col">Δx²</th>
                <th scope="col">ΔxΔy</th>
              </tr>
            </thead>
            <tbody>
              {challenge.points.map(({ x, y }, i) => (
                <tr key={i} data-active-row={stage?.row === i}>
                  <th scope="row">{i + 1}</th>
                  <td>{x}</td>
                  <td>{y}</td>
                  {['dx', 'dy', 'xx', 'xy'].map((key) => {
                    const at = steps.findIndex((s) => s.id === key + '-' + i);
                    const value = steps[at]?.expected;
                    return (
                      <td key={key}>
                        {at < position && value && value !== 'nonunique'
                          ? displayRational(value)
                          : '—'}
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p>
          {t('Étapes validées', 'Validated steps')} : {position} /{' '}
          {steps.length}
        </p>
        <dl data-regression-validated>
          {steps
            .slice(0, position)
            .filter((s) => !/^(dx|dy|xx|xy)-/.test(s.id))
            .map((s) => (
              <div key={s.id}>
                <dt>{s.label[locale]}</dt>
                <dd>
                  {s.expected === 'nonunique'
                    ? t('Non unique', 'Nonunique')
                    : displayRational(s.expected)}
                </dd>
              </div>
            ))}
        </dl>
        {stage && (
          <form
            onSubmit={(event) => {
              event.preventDefault();
              check();
            }}
          >
            <label htmlFor={id + '-answer'}>{stage.label[locale]}</label>
            <p id={id + '-format'}>
              {stage.expected === 'nonunique'
                ? t(
                    'Écrivez unique ou non unique.',
                    'Enter unique or nonunique.',
                  )
                : t(
                    'Entier, fraction exacte ou décimal exact (ex. -2/3 ou 0,5). N’arrondissez pas.',
                    'Integer, exact fraction or exact decimal (e.g. -2/3 or 0.5). Do not round.',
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
              onChange={(event) => {
                setAnswer(event.currentTarget.value);
                setInvalid(false);
                setFeedback('');
              }}
            />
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
            <p id={id + '-hint'} hidden={!hint}>
              {stage.hint[locale]}
            </p>
          </form>
        )}
        <p id={id + '-feedback'} role="status" aria-atomic="true">
          {invalid ? t('À revoir : ', 'Try again: ') : ''}
          {feedback}
          {!stage &&
            t(' Toutes les étapes sont validées.', ' All steps validated.')}
        </p>
        {!stage && (
          <div data-regression-complete>
            <p>
              {index === 3
                ? t(
                    'Toutes les droites satisfaisant 2m + p = 3 minimisent la perte. La droite avec m = 1 est seulement un exemple.',
                    'All lines satisfying 2m + p = 3 minimise loss. The line with m = 1 is only an example.',
                  )
                : t(
                    'La droite passe par G. La somme des résidus est nulle ; cela seul ne prouve pas l’optimalité.',
                    'The line passes through G. Residuals sum to zero; that alone does not establish optimality.',
                  )}
            </p>
            <p>
              {index === 0
                ? t(
                    'La prédiction en x = 4 est une extrapolation.',
                    'The prediction at x = 4 is an extrapolation.',
                  )
                : t(
                    'La prédiction est dans la plage observée.',
                    'The prediction is within the observed range.',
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
          'Activez JavaScript ou utilisez les exercices sur papier de la leçon.',
          'Enable JavaScript or use the lesson’s paper exercises.',
        )}
      </p>
      <p>
        {t(
          'Atelier public non noté, sans enregistrement de progression. Justifiez les calculs sur papier.',
          'Public ungraded workshop without saved progress. Justify the calculations on paper.',
        )}
      </p>
    </section>
  );
}
