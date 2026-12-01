import { useEffect, useId, useRef, useState } from 'react';
import type { Locale } from '../lib/i18n';
import {
  checkDerivativeStage,
  derivativeChallenges,
} from '../lib/l39-derivative-diagnostic';
import '../styles/l39-diagnostic.css';

export default function DerivativeDiagnostic({ locale }: { locale: Locale }) {
  const t = (fr: string, en: string) => (locale === 'fr' ? fr : en);
  const id = useId();
  const field = useRef<HTMLInputElement>(null);
  const [ready, setReady] = useState(false);
  const [index, setIndex] = useState(0);
  const [path, setPath] = useState(0);
  const [steps, setSteps] = useState<string[]>([]);
  const [answer, setAnswer] = useState('');
  const [feedback, setFeedback] = useState('');
  const [invalid, setInvalid] = useState(false);
  const [hint, setHint] = useState(false);
  const [assisted, setAssisted] = useState(false);
  useEffect(() => setReady(true), []);

  const challenge = derivativeChallenges[index]!;
  const selected = challenge.paths[path]!;
  const stage = selected.stages[steps.length];

  function reset(next: number, route = 0) {
    setIndex(next);
    setPath(route);
    setSteps([]);
    setAnswer('');
    setFeedback('');
    setInvalid(false);
    setHint(false);
    setAssisted(false);
  }

  function check() {
    if (!stage) return;
    const result = checkDerivativeStage(index, path, steps.length, answer);
    if (result !== 'correct') {
      setInvalid(true);
      setAssisted(true);
      setFeedback(
        result === 'format'
          ? t(
              'Format non évalué. Respectez le format demandé.',
              'Unsupported format. Use the requested format.',
            )
          : stage.hint[locale],
      );
      field.current?.focus();
      return;
    }
    setSteps((previous) => [...previous, answer.trim()]);
    setAnswer('');
    setFeedback(t('Étape correcte.', 'Correct step.'));
    setInvalid(false);
    setHint(false);
    field.current?.focus();
  }

  return (
    <section
      className="l39-panel l39-diagnostic"
      data-derivative-diagnostic
      aria-labelledby={id}
    >
      <p className="l39-panel-title" id={id}>
        {t(
          'Atelier : dériver pas à pas',
          'Workshop: differentiate step by step',
        )}
      </p>
      <p>
        {t(
          'Écrivez les calculs, sans choisir une réponse. Une erreur bloque seulement l’étape actuelle.',
          'Write the calculations instead of selecting an answer. An error blocks only the current step.',
        )}
      </p>
      <div hidden={!ready}>
        <label htmlFor={id + '-challenge'}>
          {t('Fonction à dériver', 'Function to differentiate')}
        </label>
        <select
          id={id + '-challenge'}
          value={index}
          onChange={(event) => reset(Number(event.currentTarget.value))}
        >
          {derivativeChallenges.map((item, i) => (
            <option key={item.id} value={i}>
              {item.expression}
            </option>
          ))}
        </select>
        <p data-derivative-expression>
          <strong>f(x) = {challenge.expression}</strong>
        </p>
        <label htmlFor={id + '-path'}>{t('Méthode', 'Method')}</label>
        <select
          id={id + '-path'}
          value={path}
          onChange={(event) => reset(index, Number(event.currentTarget.value))}
        >
          {challenge.paths.map((item, i) => (
            <option key={i} value={i}>
              {item.label[locale]}
            </option>
          ))}
        </select>
        <p>
          {t('Étapes validées', 'Validated steps')} : {steps.length} /{' '}
          {selected.stages.length}
        </p>
        {steps.length > 0 && (
          <ol data-derivative-trace>
            {steps.map((value, i) => (
              <li key={i}>
                {selected.stages[i]!.label[locale]} : {value}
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
            <label htmlFor={id + '-answer'}>{stage.label[locale]}</label>
            <p id={id + '-format'}>
              {stage.kind === 'domain'
                ? t(
                    'Saisissez R pour les réels, ou x!= suivi de la valeur exclue.',
                    'Enter R for all reals, or x!= followed by the excluded value.',
                  )
                : stage.kind === 'expanded'
                  ? t(
                      'Développez sans parenthèses, en utilisant x, des entiers et des puissances.',
                      'Expand without parentheses, using x, integers and powers.',
                    )
                  : t(
                      'Expressions polynomiales : x, entiers, +, -, *, ^ et parenthèses. Exemple : 2x(x+1). Pas de division.',
                      'Polynomial expressions: x, integers, +, -, *, ^ and parentheses. Example: 2x(x+1). No division.',
                    )}
            </p>
            <input
              id={id + '-answer'}
              ref={field}
              value={answer}
              maxLength={100}
              autoComplete="off"
              aria-invalid={invalid}
              aria-describedby={id + '-format ' + id + '-feedback'}
              onChange={(event) => {
                setAnswer(event.currentTarget.value);
                setInvalid(false);
                setFeedback('');
              }}
            />
            <div className="l39-actions">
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
          {!stage &&
            t(' Toutes les étapes sont validées.', ' All steps validated.')}
        </p>
        {!stage && (
          <div data-derivative-complete>
            <p>{challenge.correction[locale]}</p>
            <p>
              {t(
                'Justifiez sur papier le choix de la règle et chaque calcul. L’atelier vérifie les expressions soumises, pas votre preuve rédigée.',
                'Justify the rule choice and each calculation on paper. The workshop checks submitted expressions, not your written proof.',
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
        <div className="l39-actions">
          <button type="button" onClick={() => reset(index, path)}>
            {t('Recommencer ce défi', 'Restart this challenge')}
          </button>
        </div>
      </div>
      <p hidden={ready}>
        {t(
          'Activez JavaScript pour cet atelier ; les exemples et les corrections sur papier restent disponibles.',
          'Enable JavaScript for this workshop; paper examples and solutions remain available.',
        )}
      </p>
      <p>
        {t(
          'Atelier public non noté, sans enregistrement de progression. Le vérificateur est limité aux polynômes à coefficients entiers et aux domaines proposés.',
          'Public ungraded workshop without saved progress. The checker is limited to integer-coefficient polynomials and the supplied domains.',
        )}
      </p>
    </section>
  );
}
